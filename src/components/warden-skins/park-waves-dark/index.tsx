import { LazyImage } from "@adminui-dev/antd-layout"
import type { ThemeSkin }  from "@adminui-dev/antd-layout"
import { Grid } from "antd"

const { useBreakpoint } = Grid

const skinBgStyles:React.CSSProperties = {
    position:"absolute",
    inset:"0",
    backgroundColor:"#000105",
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
            <LazyImage style={{...leftStyle,...imgStyles,top:"0px"}} src="/images/skins/park-waves-dark/aside-bg-dark.webp" alt="aisde-bg.webp" />
            <LazyImage style={{...imgStyles,width:"90%",top:"0px",right:"0px"}} src="/images/skins/park-waves-dark/header-bg-dark.webp" alt="header-bg.webp" />
            <LazyImage style={{...imgStyles,height:"80px",bottom:"0px",right:"0px"}} src="/images/skins/park-waves-dark/footer-bg-dark.webp" alt="header-bg.webp" />
        </div>
    )
}
const skin:ThemeSkin = {
    "name":"ParkWavesDark",    
    "skinType":"system",
    "author":"zhouwenqi",
    "description":"Dark-themed skin with purple water ripples",
    "publishDate":"2026/10/2 12:18",
    "layoutConfig":{
        "theme":"dark",
        "primaryColor":"#6e53da",
        "colorLink":"#785ce7",
        "noneHeader":false,
        "hideBorder":false,
        "asideBlur":true,
        "headerBlur":true,
        "largeBrand":true,
        "containerBlur":true,
        "menuItemSelectColor":"primary",
    },       
    "antdToken":{
        "colorBgBase": "#0c0c0d",
        "colorTextBase": "#f9f8fd"
    }, 
    "logo":"/images/skins/park-waves-dark/app-logo-dark.webp",
    "icon":"/images/skins/park-waves-dark/skin-icon-dark.webp",
    "backgroundContent":<ImageBackground  />
}
export default skin