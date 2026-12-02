import { LazyImage } from "@adminui-dev/antd-layout"
import type {ThemeSkin} from "@adminui-dev/antd-layout"

const skinBgStyles:React.CSSProperties = {
    position:"absolute",
    backgroundColor:"#d0e1db",
    inset:"0",
}
const imgStyles:React.CSSProperties = {
    position:"absolute",
    transition:"width 0.3s, height 0.3s, opaticy 0.3s"
}
const skin:ThemeSkin = {
    "name":"greenWoodsLight",  
    "label":"GreenWoodsLight",
    "author":"adminui.dev",
    "description":"Deep green forest distant skin with stag and moonlight",
    "skinType":"system",
    "layoutConfig":{
        "theme":"light",
        "primaryColor":"#27614a",
        "colorLink":"#2d6b52",
        "noneHeader":false,
        "hideBorder":false,
        "asideBlur":true,
        "headerBlur":true,
        "largeBrand":true,
        "containerBlur":true,
        "menuItemSelectColor":"primary",
    },  
    "antdToken":{
        "colorBgBase": "#eff8f4",
        "colorTextBase": "#131414"
    },       
    "logo":"/images/skins/green-woods-light/app-logo-light.webp",
    "icon":"/images/skins/green-woods-light/skin-icon-light.webp",
    "backgroundContent":(
        <div style={skinBgStyles}>
            <LazyImage style={{...imgStyles,...imgStyles,top:"0px",right:"0px"}} src="/images/skins/green-woods-light/top-right-bg.webp" alt="top-right-bg.webp" />
            <LazyImage style={{...imgStyles,...imgStyles,bottom:"0px",left:"0px"}} src="/images/skins/green-woods-light/bottom-left-bg.webp" alt="bottom-left-bg.webp" />
            <LazyImage style={{...imgStyles,...imgStyles,top:"-10px",left:"20px"}} src="/images/skins/green-woods-light/top-left-bg.webp" alt="top-left-bg.webp" />
        </div>
    )
}
export default skin