"""Graba las frases de voces/frases.json con Kokoro-82M (licencia Apache 2.0), una voz sintética libre.
Uso: KOKORO=carpeta python graba.py parte total   (deja un WAV por frase en $KOKORO/wav y una nota de cuánto se entiende)
     KOKORO=carpeta python graba.py arma          (arma assets/voces.bin y assets/voces.json)
La carpeta KOKORO lleva m.onnx, voces/*.bin y, si se quiere medir, wm/ (Whisper small para faster-whisper)."""
import sys,os,re,json,hashlib,subprocess,difflib,unicodedata,numpy as np
K=os.environ['KOKORO']+'/'; AQ=os.path.dirname(os.path.abspath(__file__))+'/'; W=K+'wav/'; os.makedirs(W,exist_ok=True)
L=json.load(open(AQ+'frases.json'))
IDI=[('pt-br','pf_dora',r'tudo bem|Bem-vindo|praia'),('en-us','bm_george',r'how are|Welcome|^Taxi|Good morning|Lovely|day, mate'),('fr-fr','ff_siwis',r'Bonjour|Bienvenue|baguette|Bon app'),('it','im_nicola',r'Ciao|Benvenuto|Mamma mia|Mangia')]
LEE=[(r'\b911\b','nueve once'),(r'\bIA\b','i a'),(r'\bGPS\b','ge pe ese'),(r'\bDNI\b','de ene i'),(r'\bLED\b','led'),('→',','),(r'(\d) kg','\\1 kilos'),('del-fin','del fin'),('Jaguar you','Jaguar iu'),('es-pera','es pera'),('ex-preso','ex preso'),('Zum-ba','Zúmba'),('Saka-moko','Saca moco'),('Kasitoko','Casi toco'),('Tokofondo','Toco fondo'),('sieeete','siéete'),('cuBUS, no cúbus','cubús, no cúbus'),(r'\.\.\.|…','.')]
tarea=lambda: [(t,v) for t,q in L for v in (['f','m'] if q=='a' else [q])]
arch=lambda t,v: W+hashlib.md5((v+t).encode()).hexdigest()[:14]
def nor(t): return re.sub(r'[^a-z0-9ñ ]','',''.join(c for c in unicodedata.normalize('NFD',t.lower().replace('ñ','\1')) if unicodedata.category(c)!='Mn').replace('\1','ñ'))
if sys.argv[1]=='arma':
    bi=b''; ix=[]; seg=0
    for t,v in tarea():
        m=subprocess.run(['ffmpeg','-v','error','-i',arch(t,v)+'.wav','-ar','22050','-ac','1','-c:a','libmp3lame','-b:a','24k','-write_xing','0','-id3v2_version','0','-map_metadata','-1','-f','mp3','-'],stdout=subprocess.PIPE,check=True).stdout
        m+=b'\0'*(-len(m)%3); bi+=m; ix.append([t,'f' if v=='f' else 'm',len(m)//3])
    for n in ['risa0','risa1','risa2']:
        m=open(K+n+'.mp3','rb').read(); m+=b'\0'*(-len(m)%3); bi+=m; ix.append([n,'r',len(m)//3])
    open(AQ+'../assets/voces.bin','wb').write(bi); json.dump(ix,open(AQ+'../assets/voces.json','w'),ensure_ascii=False,separators=(',',':')); print(len(ix),'grabaciones',len(bi)//1024,'KB'); sys.exit()
import onnxruntime as ort,soundfile as sf,espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
from phonemizer.backend import EspeakBackend
EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
so=ort.SessionOptions(); so.intra_op_num_threads=1; so.inter_op_num_threads=1; ses=ort.InferenceSession(K+'m.onnx',so)
SIM={c:i for i,c in enumerate(list('$;:,.!?¡¿—…"«»“” ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'+"ɑɐɒæɓʙβɔɕçɗɖðʤəɘɚɛɜɝɞɟʄɡɠɢʛɦɧħɥʜɨɪʝɭɬɫɮʟɱɯɰŋɳɲɴøɵɸθœɶʘɹɺɾɻʀʁɽʂʃʈʧʉʊʋⱱʌɣɤʍχʎʏʑʐʒʔʡʕʢǀǁǂǃˈˌːˑʼʴʰʱʲʷˠˤ˞↓↑→↗↘'̩'ᵻ"))}
BE={}
def fon(t,l,sh='ʃ'):
    b=BE.get(l) or BE.setdefault(l,EspeakBackend(l,preserve_punctuation=True,with_stress=True,language_switch='remove-flags')); f=b.phonemize([t],strip=True)[0]
    for a,c in [('t͡ʃ','ʧ'),('tʃ','ʧ'),('d͡ʒ','ʤ'),('dʒ','ʤ'),('-','')]: f=f.replace(a,c)
    if l=='es-419':
        f=f.replace('rr','r')
        if sh: f=re.sub('jj|[ʎʝʤ]',sh,f) # la ye rioplatense
    return ''.join(c for c in f if c in SIM)
VO={}
def voz(f,v,vel):
    st=VO.get(v) if v in VO else VO.setdefault(v,np.fromfile(K+f'voces/{v}.bin',np.float32).reshape(-1,256)); ids=[SIM[c] for c in f][:508]
    x=ses.run(None,{'input_ids':np.array([[0,*ids,0]],np.int64),'style':st[len(ids)][None],'speed':np.array([vel],np.float32)})[0].ravel()
    e=np.sqrt(np.convolve(x*x,np.ones(480)/480,'same')); i=np.nonzero(e>e.max()*.02)[0]; x=x[max(0,i[0]-480):i[-1]+1400]; r=np.sqrt(np.mean(x[np.abs(x)>.01]**2)); x=np.tanh(x*.16/r*1.0); n=240; x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n); return x
oido=None
if os.path.isdir(K+'wm'):
    from faster_whisper import WhisperModel; oido=WhisperModel(K+'wm',device='cpu',compute_type='int8',cpu_threads=1)
def nota(t,x,l):
    if not oido: return 1,''
    y=np.interp(np.arange(0,len(x),1.5),np.arange(len(x)),np.convolve(x,np.ones(3)/3,'same')).astype(np.float32); y=np.concatenate([np.zeros(4800,np.float32),y,np.zeros(8000,np.float32)]); o=' '.join(s.text for s in oido.transcribe(y,language=l[:2],beam_size=2,condition_on_previous_text=False)[0]); return difflib.SequenceMatcher(None,nor(t).replace(' ',''),nor(o).replace(' ',''),False).ratio(),o.strip()
a,n=int(sys.argv[1]),int(sys.argv[2])
for t,v in tarea()[a::n]:
    f=arch(t,v)
    if os.path.exists(f+'.json'): continue
    l,vo='es-419',{'f':'ef_dora','m':'em_alex','s':'em_santa'}[v]
    for q,w,e in IDI:
        if re.search(e,t): l,vo=q,w
    d=t
    for x,y in LEE: d=re.sub(x,y,d) if x[0] in '\\(' or '|' in x else d.replace(x,y)
    m=None
    for sh,vel in ([('ʃ',1),('ʒ',.95),('ʃ',.88),('',.95)] if l=='es-419' else [('',1),('',.88)]):
        x=voz(fon(d,l,sh),vo,vel); q,o=nota(d,x,l)
        if not m or q>m[0]+.03: m=(q,o,x,sh,vel)
        if q>.93: break
    sf.write(f+'.wav',m[2],24000); json.dump([t,v,round(m[0],3),m[1],m[3],m[4],len(m[2])/24000],open(f+'.json','w'),ensure_ascii=False)
