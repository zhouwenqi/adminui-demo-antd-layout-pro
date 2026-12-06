import { LazyImage } from "@adminui-dev/antd-layout"
import type {ThemeSkin} from "@adminui-dev/antd-layout"
import { Grid } from "antd"

const { useBreakpoint } = Grid

const skinBgStyles:React.CSSProperties = {
    position:"absolute",
    inset:"0",
    backgroundColor:"#fbfbfb",
}
const imgStyles:React.CSSProperties = {
    position:"absolute",
    transition:"width 0.3s, height 0.3s, opaticy 0.3s"
}
const ImageBackground=()=>{  
    const { xs } = useBreakpoint()
    const leftStyle = xs ? {"height":"100%"} : {"width:":"260px"}    
    return (
       <div style={skinBgStyles}>
            <LazyImage style={{...leftStyle,...imgStyles,top:"0px"}} src="/images/skins/blue-sky-light/bg-top-left.webp" alt="bg-top-left.webp" />
            <LazyImage style={{...imgStyles,top:"0px",right:"0px"}} src="/images/skins/blue-sky-light/bg-top-right.webp" alt="bg-top-right.webp" />
            <LazyImage style={{...imgStyles,bottom:"0px",left:"0px"}} src="/images/skins/blue-sky-light/bg-bottom-left.webp" alt="bg-bottom-left.webp" />
        </div>
    )
}
const skin:ThemeSkin = {
    "name":"blueSkyLight",    
    "skinType":"system",
    "author":"zhouwenqi",
    "description":"Bright blue sky themed skin",
    "publishDate":"2026/8/20 15:39",
    "layoutConfig":{
        "theme":"light",
        "primaryColor":"#4dbae9",     
        "colorLink":"#1f8fbe",   
        "noneHeader":false,
        "hideBorder":false,
        "asideBlur":true,
        "headerBlur":true,
        "largeBrand":true,
        "containerBlur":true,
        "menuItemSelectColor":"primary",
    },    
    "antdToken":{
        "colorBgBase": "#f4fafd",
        "colorTextBase": "#010d13"
    },     
    "logo":"/images/skins/blue-sky-light/app-logo-light.webp",
    "icon":"/images/skins/blue-sky-light/skin-icon-light.webp",
    "backgroundContent":<ImageBackground  />
}
export default skin