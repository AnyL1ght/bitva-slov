// Связь с Telegram без загрузки telegram.org: если тот сайт недоступен, игра всё равно откроется.
{
const px=window.TelegramWebviewProxy,ext=window.external,inFrame=window.parent!==window;
const inTg=!!px||/tgWebAppVersion|tgWebAppData/.test(location.hash)||(()=>{try{return sessionStorage.getItem('tg')==='1'}catch(e){return false}})();
if(inTg)try{sessionStorage.setItem('tg','1')}catch(e){}
const post=(type,data={})=>{if(!inTg)return;try{
 if(px)px.postEvent(type,JSON.stringify(data));
 else if(ext&&'notify'in ext)ext.notify(JSON.stringify({eventType:type,eventData:data}));
 else if(inFrame)window.parent.postMessage(JSON.stringify({eventType:type,eventData:data}),'https://web.telegram.org');
}catch(e){}};
let back=null;
const got=(type)=>{if(type==='back_button_pressed'&&back)back()};
window.Telegram=window.Telegram||{};window.Telegram.WebView={receiveEvent:got};
window.TelegramGameProxy=window.TelegramGameProxy||{receiveEvent:got};window.TelegramGameProxy_receiveEvent=got;
addEventListener('message',e=>{if(e.source!==window.parent||e.origin!=='https://web.telegram.org')return;try{got(JSON.parse(e.data).eventType)}catch(x){}});
window.TG={inside:inTg,
 start(){post('web_app_ready');post('web_app_expand');post('web_app_setup_swipe_behavior',{allow_vertical_swipe:false})},
 color(c){post('web_app_set_header_color',{color:c});post('web_app_set_background_color',{color:c});post('web_app_set_bottom_bar_color',{color:c})},
 back(fn){back=fn;post('web_app_setup_back_button',{is_visible:!!fn})},
 buzz(k){post('web_app_trigger_haptic_feedback',k==='hit'?{type:'impact',impact_style:'medium'}:{type:'notification',notification_type:k})}};
}
