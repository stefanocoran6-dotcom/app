# prova con il motore di Safari (WebKitGTK). uso: xvfb-run /usr/bin/python3 /home/claude/cc/officina/controlli/wk.py
import gi,sys,threading,http.server,os,json,re
gi.require_version('Gtk','3.0'); gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
D=os.environ.get('CARTELLA','/home/claude/anteprima'); PORTA=int(os.environ.get('PORTA','8852'))
TIPI={'.js':'text/javascript','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json','.css':'text/css','.html':'text/html; charset=utf-8','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg'}
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self,*a): pass
    def do_GET(self):
        p=self.path.split('?')[0].split('#')[0]; p='/index.html' if p=='/' else p
        f='/tmp/libs/node_modules/katex'+p[7:] if p.startswith('/_katex/') else D+p
        if not os.path.isfile(f) and p.startswith('/_vuoto/'): self.send_response(200); self.send_header('Content-Type','text/css' if 'css' in p else 'text/javascript'); self.send_header('Content-Length','0'); self.end_headers(); return
        if not os.path.isfile(f): self.send_response(404); self.end_headers(); print('404',p); return
        b=open(f,'rb').read(); e=os.path.splitext(f)[1]
        if e in('.js','.html') and not p.startswith('/_katex/'): b=b.replace(b'https://cdn.jsdelivr.net/npm/katex@0.16.9/',b'/_katex/').replace(b'https://cdn.tailwindcss.com',b'/_vuoto/t.js').replace(b'https://fonts.googleapis.com',b'/_vuoto')
        self.send_response(200); self.send_header('Content-Type',TIPI.get(e,'application/octet-stream')); self.send_header('Content-Length',str(len(b))); self.end_headers()
        try: self.wfile.write(b)
        except Exception: pass
threading.Thread(target=http.server.ThreadingHTTPServer(('127.0.0.1',PORTA),H).serve_forever,daemon=True).start()
class Telefono:
    def __init__(s,w=390,h=790):
        s.ctx=WebKit2.WebContext.new_ephemeral(); s.w=WebKit2.WebView.new_with_context(s.ctx); st=s.w.get_settings(); st.set_enable_write_console_messages_to_stdout(True); st.set_enable_developer_extras(True)
        st.set_user_agent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1')
        s.f=Gtk.Window(); s.f.set_default_size(w,h); s.f.set_decorated(False); s.f.add(s.w); s.f.show_all(); s.misura=(w,h)
    def aspetta(s,ms):
        l=GLib.MainLoop(); GLib.timeout_add(ms,lambda:(l.quit(),False)[1]); l.run()
    def vai(s,u):
        s.w.load_uri(u); s.aspetta(1200)
    def js(s,c):
        l=GLib.MainLoop(); r={}
        def fine(w,res):
            try: v=w.evaluate_javascript_finish(res); r['v']=v.to_string() if v is not None else None
            except Exception as e: r['v']='ERRORE '+str(e)
            l.quit()
        s.w.evaluate_javascript('(()=>{try{return JSON.stringify('+c+')}catch(e){return "ERR "+e.message}})()',-1,None,None,None,fine); GLib.timeout_add(8000,lambda:(l.quit(),False)[1]); l.run()
        v=r.get('v')
        try: return json.loads(v)
        except Exception: return v
    def foto(s,f):
        l=GLib.MainLoop()
        def fine(w,res):
            try: w.get_snapshot_finish(res).write_to_png(f)
            except Exception as e: print('foto',e)
            l.quit()
        s.w.get_snapshot(WebKit2.SnapshotRegion.VISIBLE,WebKit2.SnapshotOptions.NONE,None,fine); GLib.timeout_add(8000,lambda:(l.quit(),False)[1]); l.run()
U=f'http://127.0.0.1:{PORTA}/'
