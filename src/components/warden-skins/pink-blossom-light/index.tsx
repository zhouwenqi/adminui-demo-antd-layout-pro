import { LazyImage } from "@adminui-dev/antd-layout"
import type { ThemeSkin } from "@adminui-dev/antd-layout"

const skinBgStyles: React.CSSProperties = {
    position: "absolute",
    inset: "0",
    backgroundColor: "#fff7fa",
    pointerEvents: "none",
}

const imgStyles: React.CSSProperties = {
    position: "absolute",
    transition: "opacity 0.3s, transform 0.3s",
}

const skin: ThemeSkin = {
    name: "pinkBlossomLight",
    label: "Pink Blossom Light",
    author: "Warden.vip",
    description: "Soft sakura blossoms with a warm blush-pink palette",
    skinType: "system",
    layoutConfig: {
        theme: "light",
        primaryColor: "#c24c7d",
        colorLink: "#ad3569",
        noneHeader: false,
        hideBorder: false,
        asideBlur: true,
        headerBlur: true,
        largeBrand: true,
        containerBlur: true,
        menuItemSelectColor: "primary",
    },
    antdToken: {
        colorBgBase: "#fff7fa",
        colorTextBase: "#30232a",
    },
    logo: "/images/skins/pink-blossom-light/app-logo-light.svg",
    icon: "/images/skins/pink-blossom-light/skin-icon-light.svg",
    backgroundContent: (
        <div style={skinBgStyles}>
            <LazyImage
                style={{
                    ...imgStyles,
                    width: "min(56vw, 780px)",
                    top: "-70px",
                    right: "-60px",
                    opacity: 0.88,
                }}
                src="/images/skins/pink-blossom-light/top-right-bg.svg"
                alt="Pink blossom sky"
            />
            <LazyImage
                style={{
                    ...imgStyles,
                    width: "min(48vw, 680px)",
                    bottom: "-35px",
                    left: "-10px",
                    opacity: 0.82,
                }}
                src="/images/skins/pink-blossom-light/bottom-left-bg.svg"
                alt="Cherry blossom branch"
            />
            <LazyImage
                style={{
                    ...imgStyles,
                    width: "min(38vw, 500px)",
                    top: "-20px",
                    left: "-30px",
                    opacity: 0.66,
                }}
                src="/images/skins/pink-blossom-light/top-left-bg.svg"
                alt="Cherry blossom petals"
            />
        </div>
    ),
}

export default skin
