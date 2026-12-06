import type { ThemeSkin }  from "@adminui-dev/antd-layout"
const skinBgStyles:React.CSSProperties = {
    position:"absolute",
    inset:"0",
    backgroundColor:"transparent",
}

const ImageBackground=()=>{  
    return (
       <div style={skinBgStyles}>
        </div>
    )
}
const skin:ThemeSkin = {
    "name":"parkWavesNone",    
    "skinType":"system",
    "author":"zhouwenqi",
    "description":"Minimalist sidebar style",
    "publishDate":"2025/9/13 14:32",
    "layoutConfig":{
        "theme":"light",
        "layoutType":"leftMenu",
        "asideMenuInline":false,
        "asideMenuGroup":true,
        "hideBorder":true,
        "splitMenu":false,        
        "primaryColor":"#161616",
        "containerMargin":12,
        "menuIconSize":16,
        "noneHeader":true,
        "asideBlur":false,
        "asideTransparent":true,
        "containerBlur":false,
        "hideTitle":true,
        "largeBrand":true,    
        "visibleBreadcrumbIcon":"all",
        "collapsedPosition":"top",
        "menuItemSelectColor":"invert",
    },        
    "logo":"/images/skins/park-waves-none/app-logo-none.webp",
    "icon":"/images/skins/park-waves-none/skin-icon-none.webp",
    "backgroundContent":<ImageBackground  />
}
export default skin