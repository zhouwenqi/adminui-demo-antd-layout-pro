import { LazyImage } from "@adminui-dev/antd-layout"
import type {ThemeSkin} from "@adminui-dev/antd-layout"
import { Grid } from "antd"

const { useBreakpoint } = Grid

const skinBgStyles:React.CSSProperties = {
    position:"absolute",
    inset:"0",
    backgroundColor:"#090a0b",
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
            <LazyImage style={{...leftStyle,...imgStyles,top:"0px"}} src="/images/skins/blue-sky-dark/bg-top-left-dark.webp" alt="bg-top-left-dark.webp" />
            <LazyImage style={{...imgStyles,top:"0px",right:"0px"}} src="/images/skins/blue-sky-dark/bg-top-right-dark.webp" alt="bg-top-right-dark.webp" />
            <LazyImage style={{...imgStyles,bottom:"0px",left:"0px"}} src="/images/skins/blue-sky-dark/bg-bottom-left.webp" alt="bg-bottom-left.webp" />
        </div>
    )
}
const skin:ThemeSkin = {
    "name":"blueSkyDark",    
    "skinType":"system",
    "author":"zhouwenqi",
    "description":"Dark-themed skin with a blue sky",
    "publishDate":"22026/8/21 21:28",
    "layoutConfig":{
        "theme":"dark",
        "primaryColor":"#32a7da",   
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
        "colorBgBase": "#0b0c0c",
        "colorTextBase": "#f4fafd"
    },       
    "logo":"/images/skins/blue-sky-dark/app-logo-dark.webp",
    "icon":"/images/skins/blue-sky-dark/skin-icon-dark.webp",
    "backgroundContent":<ImageBackground  />
}
export default skin