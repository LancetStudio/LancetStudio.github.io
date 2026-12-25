(function () {
    "use strict";

    const root = document.documentElement;
    const body = document.body;
    const mobileMenuMedia = window.matchMedia("(max-width: 680px)");
    const reducedMotionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    const translations = {
        zh: {
            skipToContent: "跳到正文",
            products: "产品",
            about: "关于",
            faq: "说明",
            privacy: "隐私",
            viewProducts: "查看产品",
            heroEyebrow: "柳叶刀科技工作室 · Lancet Studio",
            heroHeadline: "开发真正需要的软件",
            heroLead: "柳叶刀科技工作室（Lancet Studio）由独立开发者运营，开发和维护临床计算、科研显微阅片与摄影位置管理应用。",
            heroSecondary: "了解工作室",
            currentBuild: "App Store 已上架",
            currentProduct: "已发布产品",
            heroShutterMapSummary: "ShutterMap 使用 iPhone 或 iPad 记录拍摄位置，并可在 iPhone、iPad 或 Mac 上管理 GPX、匹配照片和视频，再按需写入位置与创作者信息。",
            viewProgress: "查看并下载",
            productsDescription: "查看各产品的功能、适用设备和获取方式。",
            aboutLead: "柳叶刀科技工作室（Lancet Studio）由独立开发者运营，围绕明确的使用场景开发和维护软件，并对产品范围、验证与发布负责。",
            aboutBody: "工作室负责需求分析、界面设计、代码实现、测试与文档，并使用人工智能工具辅助资料整理和开发工作。产品判断、质量审核与最终发布仍由工作室完成。",
            aboutBodyTwo: "验证方法按产品用途确定。计算功能重点核对公式来源、计算过程和使用边界；显微阅片与位置文件功能重点检查格式解码、权限、数据存放、原文件处理和写入结果。",
            aboutFocus: "产品功能、适用设备及数据处理方式在对应产品页面中说明。",
            contactStudio: "联系工作室",
            faqTitle: "开发与使用边界",
            faqWhoTitle: "开发与审核",
            faqWhoBody: "Lancet Studio 负责产品方向、功能范围、质量审核与发布。人工智能工具用于辅助资料整理、设计、开发、测试和文档，不替代最终判断。",
            faqReleaseTitle: "获取产品",
            faqReleaseBody: "BSA 可通过微信小程序使用；ShutterMap 可从 App Store 下载，适用于 iPhone、iPad 与 Mac（需要 iOS / iPadOS 18 或 macOS 15 及以上版本，价格与试用条款以 App Store 页面为准）；OpenLoupe 可从 GitHub Releases 免费下载通用架构 .dmg（需要 macOS 14 及以上版本），Mac App Store 官方签名版正在审核中。",
            faqDataTitle: "数据与文件",
            faqDataBody: "BSA 的计算在设备本地完成，只保存公式、方案和显示方式等偏好，不保存当次计算输入。ShutterMap 的位置及受支持设置可通过用户本人的私人 iCloud 同步；照片默认导出副本，视频更新元数据时不转码画面或音频。OpenLoupe 在 macOS 沙盒下完全离线运行且不申请网络权限，所有切片文件仅在本地读取。",
            ctaTitle: "产品咨询与使用反馈",
            ctaBody: "如需咨询产品或反馈问题，请在邮件中注明产品名称、设备、系统版本和复现步骤，便于定位和处理。",
            ctaButton: "发送邮件",
            emptyProductsTitle: "暂无产品",
            emptyProductsBody: "产品正式发布后将在此列出。",
            primaryNavigation: "主导航",
            footerNavigation: "页脚导航",
            language: "语言",
            languageChanged: "语言已切换为 {language}",
            openMenu: "打开菜单",
            closeMenu: "关闭菜单",
            bsaTitle: "BSA 体表面积计算",
            bsaSummary: "BSA 微信小程序用于成人体表面积计算及乳腺肿瘤常用方案复核，提供三种 BSA 公式、剂量依据与配药提示。",
            bsaStatus: "微信小程序 · 已发布",
            learnBsa: "查看 BSA",
            openMiniProgram: "打开 BSA 小程序",
            bsaAccessTitle: "打开 BSA 小程序",
            bsaAccessBody: "点击下方按钮可从手机浏览器或微信进入。若未能唤起微信，请在微信中搜索“体表面积BSA”。",
            miniProgramSearchLabel: "微信搜索：",
            copyMiniProgramName: "复制小程序名称",
            miniProgramNameCopied: "已复制“体表面积BSA”，请前往微信搜索。",
            miniProgramNameCopyFailed: "未能自动复制，请手动复制“体表面积BSA”。",
            shutterMapStatus: "App Store 已上架 · iPhone / iPad / Mac",
            shutterMapTitle: "ShutterMap｜快门地图",
            shutterMapDisplayName: "快门地图",
            shutterMapHeroHeadline: "为照片与视频补全拍摄地点",
            shutterMapSummary: "用 iPhone 或 iPad 记录地点，再在 iPhone、iPad 或 Mac 上按拍摄时间完成匹配。也可按日期管理轨迹、导入或导出 GPX，并按需写入创作者信息。",
            openLoupeStatus: "GitHub 开源发布 · macOS",
            openLoupeTitle: "OpenLoupe",
            openLoupeDisplayName: "全景病理与多色荧光阅片器",
            openLoupeHeroHeadline: "在 Mac 上流畅浏览全景病理与多色荧光切片",
            openLoupeSummary: "基于纯 Swift、SwiftUI 与 Metal 构建的轻量级 macOS 显微切片阅片器。支持 MRXS、SVS、NDPI、OME-TIFF 与金字塔 TIFF，全程本地离线运行，适用于科研与教学浏览。",
            viewOpenLoupe: "查看 OpenLoupe",
            openLoupeDownloadGitHub: "前往 GitHub 下载",
            openLoupeSeeFormats: "查看支持格式",
            openLoupeViewSource: "查看开源代码",
            openLoupePrivacyLink: "查看隐私说明",
            openLoupeSupportLink: "联系产品支持",
            openLoupeHeroArtLabel: "OpenLoupe 显微切片与多色荧光视野示意图",
            openLoupeArtCaption: "全景切片 · 多色荧光 · 离线",
            openLoupeHeroFactsLabel: "OpenLoupe 产品特点",
            openLoupeHeroFactNative: "MIT 开源 · 纯原生 Swift 与 Metal",
            openLoupeHeroFactOffline: "100% 本地离线 · 无网络权限",
            openLoupeHeroFactResearch: "仅供科研与教学 · 非医疗器械",
            openLoupeHeroInterfaceLabel: "OpenLoupe 在 Mac 上浏览多色荧光切片的真实界面",
            openLoupeMacScreenshotAlt: "Mac 版 OpenLoupe 浏览多通道免疫荧光 MRXS 切片并实时调节通道参数的主界面",
            openLoupeHeroInterfaceCaption: "原生 Metal GPU 瓦片渲染与实时多通道荧光调色，支持物理比例尺与导航图。",
            openLoupeFormatsTitle: "支持五类主流显微切片格式",
            openLoupeFormatsBody: "核心解码引擎基于纯 Swift 与苹果系统框架构建，直接读取本地全景病理与多色荧光切片金字塔，无需额外部署命令行工具或服务器。",
            openLoupeFormatMiraxBody: "支持明场 RGB 与多通道荧光（含多组 FilterLevel 通道打包）、金字塔层级以及缩略图、宏观图与标签图；直接拖入同名数据文件夹即可一步打开。",
            openLoupeFormatSvsBody: "支持分块 JPEG（含 JPEGTables 与色彩校准）及 JPEG 2000（33003/33005）、金字塔层级、物镜倍率与 MPP 物理分辨率以及附属图像。",
            openLoupeFormatNdpiBody: "读取滨松切片的多倍率金字塔层级（SourceLens）、宏观图与导航图，并自动换算物理像素比例尺。",
            openLoupeFormatTiffTitle: "OME-TIFF 与金字塔 TIFF / BigTIFF",
            openLoupeFormatTiffBody: "兼容经典 TIFF 与 64 位 BigTIFF、8-bit / 16-bit 多通道荧光堆叠、OME-XML 通道伪彩与波长、SubIFD 金字塔及主流无损与有损压缩。",
            openLoupeFluorescenceEyebrow: "多色荧光",
            openLoupeFluorescenceTitle: "GPU 实时多重免疫荧光调色",
            openLoupeFluorescenceBody: "右侧面板提供单通道开关、单通道独显（Solo）、常用荧光伪彩预设、黑场/白场与 Gamma 滑杆，以及一键自动对比度。",
            openLoupeFluorescencePointOne: "不限通道数的 Metal 硬件叠加混合",
            openLoupeFluorescencePointTwo: "拖动滑杆全程 GPU 实时计算，无需重新解码瓦片",
            openLoupeFluorescencePointThree: "支持 Solo（S）单通道独显与一键重置",
            openLoupeFluorescenceNote: "静态浏览时按需渲染瓦片，CPU 与 GPU 保持近零占用，大尺寸多通道切片同样流畅。",
            openLoupeDetailScreenshotAlt: "OpenLoupe 在高倍视野下实时调节三通道免疫荧光黑场、白场与 Gamma 的界面",
            openLoupeDetailScreenshotCaption: "实时调节各通道黑场、白场、Gamma 与伪彩预设，高倍细节即时更新。",
            openLoupeWorkflowEyebrow: "原生体验",
            openLoupeWorkflowTitle: "流畅缩放、物理标尺与快照导出",
            openLoupeWorkflowBody: "针对 macOS 键鼠与触控板细节打磨，并整合切片元数据、附属图像与高清视野导出，便于日常阅片与科研作图整理。",
            openLoupeWorkflowPointOne: "鼠标滚轮光标定点缩放、触控板捏合与 5×–20× 倍率预设",
            openLoupeWorkflowPointTwo: "基于 MPP 元数据的实时 µm/mm 标尺与交互微缩导航图",
            openLoupeWorkflowPointThree: "支持 ⌘E 按 1×、2×、4× 无损导出 PNG 或 TIFF 并可选比例尺",
            openLoupeWorkflowNote: "切片信息面板集中展示像素尺寸、物理尺寸、物镜倍率、压缩方式与缩略图、宏观图、标签图。",
            openLoupeBrightfieldScreenshotAlt: "OpenLoupe 浏览明场 Aperio SVS 切片并展示切片信息与附属图像的界面",
            openLoupeBrightfieldScreenshotCaption: "明场病理切片浏览、切片元数据核查与缩略图、宏观图、标签图查看。",
            openLoupeTrustTitle: "本地隐私与使用边界",
            openLoupeTrustBody: "OpenLoupe 面向科研与教学显微图像浏览设计，在系统架构层面隔绝网络访问并明示用途边界。",
            openLoupeTrustOfflineTitle: "100% 本地离线与沙盒",
            openLoupeTrustOfflineBody: "开启 macOS App Sandbox 且不申请网络权限。所有切片读取、解码与 GPU 渲染仅在本地完成，文件不会离开设备，也不包含广告或统计。",
            openLoupeTrustOpenSourceTitle: "MIT 开源与零外部依赖",
            openLoupeTrustOpenSourceBody: "项目采用 MIT 协议开源，仅依赖苹果系统框架与 zlib，无需安装额外运行库，代码可公开查阅或从源码自行构建。",
            openLoupeTrustScopeTitle: "仅用于科研与教学",
            openLoupeTrustScopeBody: "OpenLoupe 仅用于医学科研、教学与一般显微图像浏览，并非医疗器械，不可用于临床病理诊断或医疗决策。",
            openLoupeTrustMiraxTitle: "MRXS 切片打开方式",
            openLoupeTrustMiraxBody: "每张 .mrxs 切片需与同名数据文件夹（含 Slidedat.ini 与数据文件）同目录存放；在沙盒模式下直接拖入同名数据文件夹即可一步完成授权与打开。",
            openLoupeAvailabilityTitle: "下载与系统要求",
            openLoupeAvailabilityBody: "OpenLoupe 适用于 macOS 14.0 及以上版本的 Apple Silicon 与 Intel Mac。当前可在 GitHub Releases 免费下载通用架构 .dmg（未附带苹果开发者签名，首次打开可在“系统设置 → 隐私与安全性”点击“仍要打开”）；带苹果官方签名的 Mac App Store 版本正在审核中，获批后同步提供。",
            shutterMapHeroFactsLabel: "ShutterMap 产品特点",
            shutterMapHeroFactRecord: "iPhone / iPad 记录地点",
            shutterMapHeroFactRaw: "RAW 原文件保持不变",
            shutterMapHeroFactPurchase: "14 天完整试用 · 一次购买",
            shutterMapHeroArtLabel: "ShutterMap 将拍摄轨迹与照片位置连接起来的示意图",
            shutterMapArtCaption: "记录 · 匹配 · 写入",
            shutterMapHeroInterfaceLabel: "ShutterMap 在 Mac 与 iPhone 上的真实界面",
            shutterMapHeroInterfaceCaption: "拍摄时记录地点，拍摄后在熟悉的设备上完成匹配与整理。",
            shutterMapMacScreenshotAlt: "Mac 版 ShutterMap 的轨迹地图、媒体匹配与创作者信息界面",
            shutterMapIPhoneScreenshotAlt: "iPhone 版 ShutterMap 的位置记录界面",
            shutterMapWorkflowTitle: "从记录到写入，四个步骤",
            shutterMapWorkflowBody: "先形成可管理的位置轨迹，再将拍摄时间与地点对应，检查匹配结果后完成写入。",
            shutterMapStepOneTitle: "记录地点",
            shutterMapStepOneBody: "拍摄时，在 iPhone 或 iPad 上记录带有时间信息的位置轨迹。",
            shutterMapStepTwoTitle: "整理轨迹",
            shutterMapStepTwoBody: "按日期查看记录，或导入、导出 GPX；需要跨设备时，可选择使用私人 iCloud。",
            shutterMapStepThreeTitle: "按拍摄时间匹配",
            shutterMapStepThreeBody: "选择照片、视频或文件，并根据拍摄时间查找对应地点；时区和相机时钟偏差均可调整。",
            shutterMapStepFourTitle: "检查并写入",
            shutterMapStepFourBody: "先查看匹配结果，再将位置和可选的创作者信息更新到图库或支持的文件中。",
            shutterMapRecordEyebrow: "拍摄时",
            shutterMapRecordTitle: "在 iPhone 或 iPad 上记录地点",
            shutterMapRecordBody: "开始记录后，拍摄期间的位置会按时间保存，之后可按日期查看，也可导出为 GPX。",
            shutterMapRecordPointOne: "低功耗长期记录或 1 至 24 小时连续记录",
            shutterMapRecordPointTwo: "按日期查看位置轨迹",
            shutterMapRecordPointThree: "导入或导出 GPX",
            shutterMapRecordNote: "Mac 不会获取当前定位，只处理导入的 GPX 或通过私人 iCloud 同步的位置记录。",
            shutterMapTrackScreenshotAlt: "iPhone 版 ShutterMap 按日期显示已记录位置轨迹",
            shutterMapTrackScreenshotCaption: "在地图上逐点查看已记录的轨迹，并按日期管理。",
            shutterMapMatchEyebrow: "拍摄后",
            shutterMapMatchTitle: "按拍摄时间找到对应地点",
            shutterMapMatchBody: "选择 Apple Photos 中的照片或视频，或添加本地文件。ShutterMap 会读取拍摄时间，从轨迹中查找对应地点，并允许校正时区与相机时钟偏差。",
            shutterMapMatchPointOne: "Apple Photos 与本地文件",
            shutterMapMatchPointTwo: "校正时区、时钟偏差与匹配范围",
            shutterMapMatchPointThree: "写入前查看匹配结果",
            shutterMapMatchNote: "匹配结果可在 iPhone、iPad 或 Mac 上检查，再更新到图库或支持的文件中。",
            shutterMapIPadScreenshotAlt: "iPad 版 ShutterMap 的照片位置匹配与创作者信息界面",
            shutterMapIPadScreenshotCaption: "导入 GPX，选择照片或视频，并决定需要写入的位置与创作者信息。",
            shutterMapTrustTitle: "原文件保护与数据处理",
            shutterMapTrustBody: "位置写入遵循不同数据源的处理边界。RAW 文件、Apple Photos 图库、普通媒体文件与私人 iCloud 分别处理。",
            shutterMapTrustRawTitle: "作为文件处理的 RAW",
            shutterMapTrustRawBody: "ShutterMap 不改写 RAW 原文件。需要写入地点时，会创建与 RAW 同名的 XMP 边车文件；如已有 XMP，则不会覆盖。",
            shutterMapTrustPhotosTitle: "Apple Photos 中的 RAW",
            shutterMapTrustPhotosBody: "仅更新照片图库中的位置，RAW 原始文件保持不变。",
            shutterMapTrustPrivacyTitle: "私人 iCloud 与隐私",
            shutterMapTrustPrivacyBody: "处理在设备端完成。应用不含广告，不进行跟踪，也不使用第三方分析。私人 iCloud 可选，启用后只同步位置与支持的设置，不同步照片或视频。",
            shutterMapTrustVerifyTitle: "替换前读回验证",
            shutterMapTrustVerifyBody: "照片默认导出副本。需要替换支持的文件时，应用先写入临时文件并读回验证；支持的视频只更新容器元数据，不转码画面或音频。",
            shutterMapAvailabilityTitle: "14 天完整功能试用",
            shutterMapAvailabilityBody: "ShutterMap 适用于 iPhone、iPad 与 Mac。试用期间开放全部功能；试用结束后，可一次购买“完整访问”。不提供订阅，也不会自动续费。iPhone 与 iPad 需要 iOS 或 iPadOS 18 及以上版本；Mac 需要 macOS 15 及以上版本；兼容性以 App Store 当前页面为准。",
            shutterMapSeeWorkflow: "了解工作流程",
            shutterMapPrivacyLink: "查看隐私说明",
            shutterMapSupportLink: "联系产品支持",
            downloadOnAppStore: "前往 App Store",
            shutterMapContact: "咨询 ShutterMap",
            viewShutterMapProgress: "查看 ShutterMap",
            viewProduct: "查看产品",
            exploreFeatures: "查看功能",
            onThisPage: "本页内容",
            overview: "概览",
            previousSection: "向左查看目录",
            nextSection: "向右查看目录",
            allProducts: "全部产品",
            calculateBsaTitle: "BSA 计算",
            calculateBsaBody: "输入成人身高和体重后，可在 Gehan-George、Du Bois 和 Mosteller 三种公式之间切换。页面会同时显示公式、代入数值和计算结果；修改输入后，结果随之更新，便于在不同公式之间核对。",
            regimensTitle: "方案与剂量",
            regimensBodyOne: "小程序按 HR+/HER2−、HER2 阳性和三阴性分组提供乳腺肿瘤常用方案入口。选择方案后，可逐项查看剂量依据和配药提示。",
            regimensBodyTwo: "方案中的 BSA 剂量、固定剂量、按体重剂量和卡铂 AUC 会分别处理，避免把不同计算逻辑混在一起。剂量比例调整仅作用于按 BSA 计算的项目，其他项目保留原有数值或公式。",
            beforeUseTitle: "使用范围与数据处理",
            beforeUseBodyOne: "所有计算均在设备本地完成。小程序只保存所选公式、方案、剂量比例和字号等使用偏好，便于下次继续使用。",
            beforeUseBodyThree: "身高、体重、年龄与肌酐只用于当次计算，不会作为本地偏好保存。小程序也不要求填写姓名、身份证号或病历号。",
            beforeUseBodyTwo: "本产品用于辅助计算与复核，不能代替处方或临床判断。实际用药仍应依据正式医嘱、药品说明书和所在机构的工作流程逐项核对。",
            references: "参考资料",
            referencesIntro: "以下资料用于核对三种 BSA 公式和卡铂 AUC 公式的来源。具体方案与用药信息仍应以正式医嘱、药品说明书和所在机构采用的规范为准。",
            calculationImageAlt: "BSA 微信小程序的公式与计算界面",
            regimensImageAlt: "BSA 微信小程序的方案列表",
            boundariesImageAlt: "BSA 微信小程序的剂量说明与使用边界",
            collection: "产品集合",
            createdBy: "创建者",
            backToHomepage: "返回首页",
            pagination: "分页",
            previous: "上一页",
            next: "下一页",
            footerTagline: "面向临床计算、科研显微阅片与摄影位置管理的独立软件工作室。",
            rssFeed: "RSS 订阅",
            githubOrg: "GitHub 开源主页",
            themeSwitchLabel: "外观模式",
            themeSystem: "跟随系统",
            themeLight: "浅色模式",
            themeDark: "深色模式",
            themeChanged: "外观已切换为{theme}",
            lightboxClose: "关闭预览",
            lightboxOpen: "点击放大查看截图",
            notFoundTitle: "页面未找到",
            notFoundBack: "返回首页",
            aboutPageTitle: "关于工作室",
            productsPageTitle: "产品",
            miniProgramTag: "微信小程序",
            lightboxLabel: "图片预览",
            heroDomainsLabel: "产品领域快捷入口",
            domainClinical: "临床计算",
            domainMicroscopy: "显微阅片",
            domainPhotography: "摄影位置"
        },
        en: {
            skipToContent: "Skip to content",
            products: "Products",
            about: "About",
            faq: "Information",
            privacy: "Privacy",
            viewProducts: "View products",
            heroEyebrow: "Lancet Studio · 柳叶刀科技工作室",
            heroHeadline: "Software built around real needs",
            heroLead: "Lancet Studio (柳叶刀科技工作室) is run by an independent developer, building and maintaining apps for clinical calculations, research microscopy viewing, and photography location management.",
            heroSecondary: "About the studio",
            currentBuild: "Available on the App Store",
            currentProduct: "Released product",
            heroShutterMapSummary: "ShutterMap records shooting locations on iPhone or iPad, then manages GPX, matches photos and videos, and writes location and creator metadata on iPhone, iPad, or Mac.",
            viewProgress: "View and download",
            productsDescription: "Explore each product’s features, supported devices, and download options.",
            aboutLead: "Lancet Studio (柳叶刀科技工作室) is run by an independent developer. It builds and maintains software for defined use cases and remains responsible for product scope, verification, and release.",
            aboutBody: "The studio handles requirements, interface design, implementation, testing, and documentation, with AI tools assisting research and development work. Product decisions, quality review, and final release remain the studio's responsibility.",
            aboutBodyTwo: "Verification follows the product's purpose. Calculation features require checks of source formulas, calculation behavior, and use limits. Microscopy and file features require checks of format decoding, permissions, storage, original-file handling, and write results.",
            aboutFocus: "Each product page explains its features, supported devices, and data handling.",
            contactStudio: "Contact the studio",
            faqTitle: "Development and use boundaries",
            faqWhoTitle: "Development and review",
            faqWhoBody: "Lancet Studio is responsible for product direction, feature scope, quality review, and release. AI tools assist research, design, development, testing, and documentation but do not replace final judgment.",
            faqReleaseTitle: "Get the products",
            faqReleaseBody: "BSA is available as a WeChat Mini Program. ShutterMap can be downloaded from the App Store for iPhone, iPad, and Mac (requires iOS/iPadOS 18 or macOS 15 or later; pricing and trial terms follow the App Store listing). OpenLoupe is available as a free universal .dmg from GitHub Releases (requires macOS 14 or later), while the Apple-signed Mac App Store edition is under review.",
            faqDataTitle: "Data and files",
            faqDataBody: "BSA calculations stay on the device. The Mini Program saves formula, regimen, and display preferences but not the inputs from a calculation. ShutterMap can sync locations and supported settings through the user's private iCloud; photos export as copies by default, and video metadata is updated without transcoding picture or audio. OpenLoupe runs completely offline under the macOS App Sandbox with no network entitlement, reading slides locally only.",
            ctaTitle: "Product enquiries and feedback",
            ctaBody: "For product enquiries or issue reports, include the product name, device, system version, and reproduction steps so the problem can be identified and handled efficiently.",
            ctaButton: "Send email",
            emptyProductsTitle: "No products listed",
            emptyProductsBody: "Products will be listed here after release.",
            primaryNavigation: "Primary navigation",
            footerNavigation: "Footer navigation",
            language: "Language",
            languageChanged: "Language changed to {language}",
            openMenu: "Open menu",
            closeMenu: "Close menu",
            bsaTitle: "BSA Body Surface Area Calculator",
            bsaSummary: "The BSA WeChat Mini Program supports adult body surface area calculations and checks of common breast cancer regimens, with three BSA formulas, dosing references, and preparation notes.",
            bsaStatus: "Available · WeChat Mini Program",
            learnBsa: "View BSA",
            openMiniProgram: "Open the BSA Mini Program",
            bsaAccessTitle: "Open the BSA Mini Program",
            bsaAccessBody: "Use the button below on a phone or in WeChat. If WeChat does not open, search for “体表面积BSA” in WeChat.",
            miniProgramSearchLabel: "Search in WeChat: ",
            copyMiniProgramName: "Copy Mini Program name",
            miniProgramNameCopied: "Copied \"体表面积BSA\". Open WeChat and paste it into Search.",
            miniProgramNameCopyFailed: "Automatic copy was unavailable. Copy \"体表面积BSA\" manually.",
            shutterMapStatus: "Available on the App Store · iPhone / iPad / Mac",
            shutterMapTitle: "ShutterMap",
            shutterMapDisplayName: "Photography location workflow",
            shutterMapHeroHeadline: "Add capture locations to your photos and videos",
            shutterMapSummary: "Record locations on iPhone or iPad, then match them by capture time on iPhone, iPad, or Mac. Manage tracks by date, import or export GPX, and add creator information when needed.",
            openLoupeStatus: "Open-Source Release · macOS",
            openLoupeTitle: "OpenLoupe",
            openLoupeDisplayName: "Whole-slide & fluorescence viewer",
            openLoupeHeroHeadline: "Fast, native whole-slide & fluorescence viewing on Mac",
            openLoupeSummary: "A lightweight, native macOS microscopy viewer built in pure Swift, SwiftUI, and Metal. Opens MRXS, SVS, NDPI, OME-TIFF, and pyramidal TIFF completely offline for research and educational use.",
            viewOpenLoupe: "View OpenLoupe",
            openLoupeDownloadGitHub: "Download on GitHub",
            openLoupeSeeFormats: "Supported formats",
            openLoupeViewSource: "View source on GitHub",
            openLoupePrivacyLink: "View privacy information",
            openLoupeSupportLink: "Contact product support",
            openLoupeHeroArtLabel: "Illustration of OpenLoupe viewing a multiplex fluorescence whole-slide image",
            openLoupeArtCaption: "Whole-Slide · Fluorescence · Offline",
            openLoupeHeroFactsLabel: "OpenLoupe product highlights",
            openLoupeHeroFactNative: "MIT open source · Native Swift & Metal",
            openLoupeHeroFactOffline: "100% offline · No network entitlement",
            openLoupeHeroFactResearch: "Research & education only · Not a medical device",
            openLoupeHeroInterfaceLabel: "Real OpenLoupe interface on Mac displaying a multiplex fluorescence slide",
            openLoupeMacScreenshotAlt: "OpenLoupe on Mac displaying a multi-channel fluorescence MRXS slide with real-time channel controls",
            openLoupeHeroInterfaceCaption: "Native Metal GPU tile rendering and real-time multiplex fluorescence controls with a calibrated scale bar and minimap.",
            openLoupeFormatsTitle: "Five whole-slide & microscopy formats",
            openLoupeFormatsBody: "Built on a pure-Swift decoder using Apple system frameworks to read pyramidal pathology and fluorescence slides locally—no external runtime or server required.",
            openLoupeFormatMiraxBody: "Brightfield RGB and multi-channel fluorescence (including multiple FilterLevel groups), pyramid levels, and thumbnail, macro, and label images. Drag the companion folder directly into OpenLoupe to open in one step.",
            openLoupeFormatSvsBody: "Tiled JPEG (with JPEGTables and color calibration) and JPEG 2000 (33003/33005), pyramid levels, objective magnification, MPP calibration, and associated images.",
            openLoupeFormatNdpiBody: "Multi-resolution magnification levels (SourceLens), macro and overview map images, and calibrated physical pixel spacing.",
            openLoupeFormatTiffTitle: "OME-TIFF & Pyramidal TIFF / BigTIFF",
            openLoupeFormatTiffBody: "Classic TIFF and 64-bit BigTIFF, 8-bit and 16-bit multi-channel fluorescence stacks, OME-XML channel colors and wavelengths, SubIFD pyramids, and standard lossless or JPEG/JP2K compressions.",
            openLoupeFluorescenceEyebrow: "Fluorescence",
            openLoupeFluorescenceTitle: "Real-time GPU multiplex fluorescence controls",
            openLoupeFluorescenceBody: "The inspector panel offers per-channel toggles, Solo (S) isolation, fluorophore pseudocolor presets, Min/Max black and white levels, Gamma sliders, and one-click Auto-Contrast.",
            openLoupeFluorescencePointOne: "Unlimited-channel Metal hardware-additive blending",
            openLoupeFluorescencePointTwo: "Live GPU slider updates with zero tile re-decoding",
            openLoupeFluorescencePointThree: "Solo (S) single-channel view and one-click reset",
            openLoupeFluorescenceNote: "On-demand tile rendering keeps idle CPU and GPU usage near zero, staying responsive on large multi-channel whole slides.",
            openLoupeDetailScreenshotAlt: "OpenLoupe displaying high-magnification three-channel fluorescence with real-time Min, Max, and Gamma controls",
            openLoupeDetailScreenshotCaption: "Adjust black level, white level, Gamma, and pseudocolor presets in real time at high magnification.",
            openLoupeWorkflowEyebrow: "Native workflow",
            openLoupeWorkflowTitle: "Fluid zoom, scale bar, and snapshot export",
            openLoupeWorkflowBody: "Tuned for macOS mouse, trackpad, and keyboard navigation, combining slide metadata, associated images, and lossless viewport export for research figures.",
            openLoupeWorkflowPointOne: "Cursor-anchored wheel zoom, trackpad pinch, and 5×–20× magnification presets",
            openLoupeWorkflowPointTwo: "Live µm/mm scale bar derived from MPP metadata and interactive minimap",
            openLoupeWorkflowPointThree: "Export 1×, 2×, or 4× lossless PNG or TIFF snapshots (⌘E) with an optional scale bar",
            openLoupeWorkflowNote: "The Slide Info tab brings together pixel and physical dimensions, objective magnification, compression details, and thumbnail, macro, and label images.",
            openLoupeBrightfieldScreenshotAlt: "OpenLoupe displaying a brightfield Aperio SVS slide with the Slide Info metadata and associated images inspector",
            openLoupeBrightfieldScreenshotCaption: "Inspect brightfield pathology slides alongside scanner metadata and thumbnail, macro, and label images.",
            openLoupeTrustTitle: "Offline privacy and intended use",
            openLoupeTrustBody: "OpenLoupe is built for scientific research and educational microscopy inspection, enforcing local-only execution at the system architecture level.",
            openLoupeTrustOfflineTitle: "100% offline & App Sandbox",
            openLoupeTrustOfflineBody: "Compiled with macOS App Sandbox enabled and no network entitlement. Slide reading, decoding, and GPU rendering happen solely on your Mac, with no ads or analytics.",
            openLoupeTrustOpenSourceTitle: "MIT licensed with zero third-party deps",
            openLoupeTrustOpenSourceBody: "Released under the MIT License using only Apple system frameworks and zlib. The full source code is open on GitHub to audit or build locally.",
            openLoupeTrustScopeTitle: "Research and educational use only",
            openLoupeTrustScopeBody: "OpenLoupe is designed exclusively for scientific research, teaching, and general microscopy image inspection. It is not a medical device and must not be used for clinical pathology diagnosis or medical decision-making.",
            openLoupeTrustMiraxTitle: "Opening MRXS slides in App Sandbox",
            openLoupeTrustMiraxBody: "Keep each .mrxs index file next to its same-name companion folder (containing Slidedat.ini and data files); dragging the companion folder directly into OpenLoupe opens it in one step.",
            openLoupeAvailabilityTitle: "Download and requirements",
            openLoupeAvailabilityBody: "OpenLoupe runs on Apple Silicon and Intel Macs with macOS 14.0 or later. Download the free universal .dmg from GitHub Releases today (unsigned—on first launch, use System Settings → Privacy & Security → Open Anyway). The Apple-signed Mac App Store edition is currently under review.",
            shutterMapHeroFactsLabel: "ShutterMap product highlights",
            shutterMapHeroFactRecord: "Record on iPhone and iPad",
            shutterMapHeroFactRaw: "Original RAW files stay untouched",
            shutterMapHeroFactPurchase: "14-day full-feature trial · One-time purchase",
            shutterMapHeroArtLabel: "Illustration of ShutterMap connecting a photo shoot route with media locations",
            shutterMapArtCaption: "Record · Match · Write",
            shutterMapHeroInterfaceLabel: "Real ShutterMap interfaces on Mac and iPhone",
            shutterMapHeroInterfaceCaption: "Record during the shoot, then match and organize on the device that suits the job.",
            shutterMapMacScreenshotAlt: "ShutterMap on Mac showing a track map, media matching, and creator information controls",
            shutterMapIPhoneScreenshotAlt: "Location recording interface in ShutterMap on iPhone",
            shutterMapWorkflowTitle: "A four-step location workflow",
            shutterMapWorkflowBody: "Build a location track, match it to capture times, review the results, and then apply the metadata.",
            shutterMapStepOneTitle: "Record",
            shutterMapStepOneBody: "Use iPhone or iPad to record a time-based location track while you shoot.",
            shutterMapStepTwoTitle: "Organize",
            shutterMapStepTwoBody: "Browse records by date, import or export GPX, and optionally use your private iCloud across devices.",
            shutterMapStepThreeTitle: "Match capture times",
            shutterMapStepThreeBody: "Select photos, videos, or files and find their locations by capture time, with adjustments for time zones and camera clock offsets.",
            shutterMapStepFourTitle: "Review and apply",
            shutterMapStepFourBody: "Review each match before applying location and optional creator information to the photo library or supported files.",
            shutterMapRecordEyebrow: "During the shoot",
            shutterMapRecordTitle: "Record locations on iPhone or iPad",
            shutterMapRecordBody: "Once recording starts, locations are saved over time so you can browse them by date or export them as GPX.",
            shutterMapRecordPointOne: "Low-power long-term or 1–24 hour continuous recording",
            shutterMapRecordPointTwo: "Browse location tracks by date",
            shutterMapRecordPointThree: "Import or export GPX",
            shutterMapRecordNote: "On Mac, ShutterMap does not access the current location. It works only with imported GPX tracks or location records synced through your private iCloud.",
            shutterMapTrackScreenshotAlt: "ShutterMap on iPhone showing a recorded location track by date",
            shutterMapTrackScreenshotCaption: "Review recorded points on the map and organize tracks by date.",
            shutterMapMatchEyebrow: "After the shoot",
            shutterMapMatchTitle: "Match each capture time to a location",
            shutterMapMatchBody: "Select photos or videos from Apple Photos, or add local files. ShutterMap reads their capture times, matches them against a track, and lets you correct for time zones and camera clock offsets.",
            shutterMapMatchPointOne: "Apple Photos and local files",
            shutterMapMatchPointTwo: "Correct time zones, clock offsets, and matching range",
            shutterMapMatchPointThree: "Review matches before applying them",
            shutterMapMatchNote: "Review matches on iPhone, iPad, or Mac before applying them to the photo library or supported files.",
            shutterMapIPadScreenshotAlt: "Photo location matching and creator metadata interface in ShutterMap on iPad",
            shutterMapIPadScreenshotCaption: "Import GPX, select photos or videos, and choose the location and creator information to apply.",
            shutterMapTrustTitle: "Original-file protection and data handling",
            shutterMapTrustBody: "Location metadata is handled according to its source, with separate boundaries for RAW files, the Apple Photos library, regular media files, and private iCloud.",
            shutterMapTrustRawTitle: "RAW files",
            shutterMapTrustRawBody: "ShutterMap does not rewrite the original RAW file. When a location is applied, it creates an XMP sidecar with the same base name and leaves any existing XMP untouched.",
            shutterMapTrustPhotosTitle: "RAW in Apple Photos",
            shutterMapTrustPhotosBody: "Only the location stored in the photo library is updated. The original RAW file remains unchanged.",
            shutterMapTrustPrivacyTitle: "Private iCloud and privacy",
            shutterMapTrustPrivacyBody: "Processing happens on device. ShutterMap has no ads or tracking and uses no third-party analytics. Private iCloud is optional; when enabled, it syncs only locations and supported settings, not photos or videos.",
            shutterMapTrustVerifyTitle: "Read-back verification before replacement",
            shutterMapTrustVerifyBody: "Photos export as copies by default. When replacing a supported file, ShutterMap writes to a temporary file and reads it back first. Supported videos update container metadata without transcoding picture or audio.",
            shutterMapAvailabilityTitle: "Try every feature for 14 days",
            shutterMapAvailabilityBody: "ShutterMap is available for iPhone, iPad, and Mac. All features are included in the 14-day trial; afterwards, Full Access is a one-time purchase with no subscription or automatic renewal. iPhone and iPad require iOS or iPadOS 18 or later. Mac requires macOS 15 or later; compatibility follows the current App Store listing.",
            shutterMapSeeWorkflow: "See how it works",
            shutterMapPrivacyLink: "View privacy information",
            shutterMapSupportLink: "Contact product support",
            downloadOnAppStore: "View on the App Store",
            shutterMapContact: "Contact about ShutterMap",
            viewShutterMapProgress: "View ShutterMap",
            viewProduct: "View product",
            exploreFeatures: "View features",
            onThisPage: "On this page",
            overview: "Overview",
            previousSection: "Previous section",
            nextSection: "Next section",
            allProducts: "All products",
            calculateBsaTitle: "Calculate BSA",
            calculateBsaBody: "Enter an adult's height and weight, then choose Gehan-George, Du Bois, or Mosteller. The formula, substituted values, and result appear together. Changing an input updates the result, making it easier to compare formulas.",
            regimensTitle: "Review regimens and doses",
            regimensBodyOne: "The Mini Program groups common breast cancer regimens by HR+/HER2-negative, HER2-positive, and triple-negative settings. Select a regimen to review its dosing references and preparation notes.",
            regimensBodyTwo: "BSA-based, fixed, weight-based, and carboplatin AUC doses are handled separately so unlike calculations are not mixed together. The dose percentage affects only BSA-based items; all other values or formulas remain unchanged.",
            beforeUseTitle: "Scope and data handling",
            beforeUseBodyOne: "All calculations take place on the device. The Mini Program saves only working preferences such as the selected formula, regimen, dose percentage, and text size so they can be used again.",
            beforeUseBodyThree: "Height, weight, age, and creatinine are used only for the current calculation and are not saved as local preferences. The Mini Program also does not ask for a name, government ID, or medical record number.",
            beforeUseBodyTwo: "This product supports calculation and checking; it does not replace a prescription or clinical judgment. Actual treatment must still be checked item by item against the prescription, drug information, and the institution's procedures.",
            references: "References",
            referencesIntro: "The sources for the three BSA formulas and the carboplatin AUC formula can be checked below. Regimen and medication information should still be verified against the formal prescription, drug information, and the standards used by the institution.",
            calculationImageAlt: "Formula and calculation screen in the BSA WeChat Mini Program",
            regimensImageAlt: "Regimen list in the BSA WeChat Mini Program",
            boundariesImageAlt: "Dose notes and use limits in the BSA WeChat Mini Program",
            collection: "Collection",
            createdBy: "Created by",
            backToHomepage: "Back to homepage",
            pagination: "Pagination",
            previous: "Previous",
            next: "Next",
            footerTagline: "Independent software studio building apps for clinical calculation, research microscopy, and photography location workflows.",
            rssFeed: "RSS Feed",
            githubOrg: "GitHub Organization",
            themeSwitchLabel: "Color scheme",
            themeSystem: "Follow system",
            themeLight: "Light mode",
            themeDark: "Dark mode",
            themeChanged: "Appearance set to {theme}",
            lightboxClose: "Close preview",
            lightboxOpen: "Click to enlarge screenshot",
            notFoundTitle: "Page not found",
            notFoundBack: "Back to homepage",
            aboutPageTitle: "About Lancet Studio",
            productsPageTitle: "Products",
            miniProgramTag: "WeChat Mini Program",
            lightboxLabel: "Image preview",
            heroDomainsLabel: "Product areas",
            domainClinical: "Clinical",
            domainMicroscopy: "Microscopy",
            domainPhotography: "Photography"
        }
    };

    function onMediaChange(mediaQuery, callback) {
        if (typeof mediaQuery.addEventListener === "function") {
            mediaQuery.addEventListener("change", callback);
        } else if (typeof mediaQuery.addListener === "function") {
            mediaQuery.addListener(callback);
        }
    }

    function initLanguage() {
        const supported = ["zh", "en"];
        const storageKey = "lancet-studio-language";
        const initialTitle = document.title;
        let currentLanguage = "zh";

        function normaliseLanguage(value) {
            const candidate = String(value || "").toLowerCase().split("-")[0];
            return supported.includes(candidate) ? candidate : "";
        }

        function storedLanguage() {
            try {
                return normaliseLanguage(window.localStorage.getItem(storageKey));
            } catch (error) {
                return "";
            }
        }

        function rememberDefaults(scope) {
            scope.querySelectorAll("[data-i18n]").forEach(function (element) {
                if (!element.hasAttribute("data-i18n-default")) {
                    element.setAttribute("data-i18n-default", element.textContent.trim());
                }
            });

            scope.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
                if (!element.hasAttribute("data-i18n-aria-label-default")) {
                    element.setAttribute("data-i18n-aria-label-default", element.getAttribute("aria-label") || "");
                }
            });

            scope.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
                if (!element.hasAttribute("data-i18n-alt-default")) {
                    element.setAttribute("data-i18n-alt-default", element.getAttribute("alt") || "");
                }
            });
        }

        function textFor(key, fallback) {
            return translations[currentLanguage]?.[key] || translations.zh[key] || fallback || key;
        }

        function syncInternalLinks() {
            document.querySelectorAll("a[href]").forEach(function (link) {
                const href = link.getAttribute("href");
                if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

                let url;
                try {
                    url = new URL(href, window.location.href);
                } catch (error) {
                    return;
                }

                if (url.origin !== window.location.origin) return;
                if (url.pathname.startsWith("/content/") || url.pathname.startsWith("/assets/") || /\.(?:xml|txt|gpx|zip|mov|jpg|png|webp|svg)$/i.test(url.pathname)) return;
                if (currentLanguage === "zh") url.searchParams.delete("lang");
                else url.searchParams.set("lang", currentLanguage);

                link.href = url.href;
            });
        }

        function updateDocumentTitle() {
            if (currentLanguage === "zh") {
                document.title = initialTitle;
                return;
            }

            if (body.classList.contains("ls-home")) {
                document.title = "Lancet Studio";
            } else if (body.classList.contains("page-privacy")) {
                document.title = textFor("privacy", "Privacy") + " | Lancet Studio";
            } else if (body.classList.contains("page-about")) {
                document.title = textFor("aboutPageTitle", "About Lancet Studio") + " | Lancet Studio";
            } else if (body.classList.contains("ls-product-archive")) {
                document.title = textFor("productsPageTitle", "Products") + " | Lancet Studio";
            } else if (body.classList.contains("ls-not-found")) {
                document.title = textFor("notFoundTitle", "Page not found") + " | Lancet Studio";
            } else if (body.classList.contains("ls-product-page") && document.querySelector('main .ls-product-hero [data-i18n="bsaTitle"]')) {
                document.title = textFor("bsaTitle") + " | Lancet Studio";
            } else if (body.classList.contains("ls-product-page") && document.querySelector('main .ls-product-hero [data-i18n="shutterMapDisplayName"]')) {
                document.title = textFor("shutterMapTitle") + " | Lancet Studio";
            } else if (body.classList.contains("ls-product-page") && document.querySelector('main .ls-product-hero [data-i18n="openLoupeDisplayName"]')) {
                document.title = textFor("openLoupeTitle") + " | Lancet Studio";
            }
        }

        function applyLanguage(announce) {
            rememberDefaults(document);
            root.lang = currentLanguage === "zh" ? "zh-CN" : currentLanguage;
            root.dataset.language = currentLanguage;

            document.querySelectorAll("[data-i18n]").forEach(function (element) {
                const key = element.dataset.i18n;
                const fallback = element.getAttribute("data-i18n-default") || element.textContent.trim();
                element.textContent = currentLanguage === "zh" ? fallback : textFor(key, fallback);
            });

            document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
                const key = element.dataset.i18nAriaLabel;
                const fallback = element.getAttribute("data-i18n-aria-label-default") || "";
                element.setAttribute("aria-label", currentLanguage === "zh" ? fallback : textFor(key, fallback));
            });

            document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
                const key = element.dataset.i18nAlt;
                const fallback = element.getAttribute("data-i18n-alt-default") || "";
                element.setAttribute("alt", currentLanguage === "zh" ? fallback : textFor(key, fallback));
            });

            document.querySelectorAll("[data-i18n-src-zh][data-i18n-src-en]").forEach(function (image) {
                const source = currentLanguage === "zh" ? image.dataset.i18nSrcZh : image.dataset.i18nSrcEn;
                if (source && image.getAttribute("src") !== source) image.setAttribute("src", source);
            });

            document.querySelectorAll("[data-language-option]").forEach(function (option) {
                option.setAttribute("aria-pressed", String(option.dataset.languageOption === currentLanguage));
            });

            const menuButton = document.querySelector("[data-menu-button]");
            if (menuButton) {
                menuButton.dataset.labelOpen = textFor("openMenu", menuButton.dataset.labelOpen);
                menuButton.dataset.labelClose = textFor("closeMenu", menuButton.dataset.labelClose);
                menuButton.setAttribute("aria-label", menuButton.getAttribute("aria-expanded") === "true" ? menuButton.dataset.labelClose : menuButton.dataset.labelOpen);
            }

            updateDocumentTitle();
            syncInternalLinks();

            if (announce) {
                document.dispatchEvent(new CustomEvent("lancet:languagechange"));
                const status = document.querySelector("[data-language-status]");
                const languageName = currentLanguage === "zh" ? "中文" : "English";
                if (status) {
                    status.textContent = textFor("languageChanged", "语言已切换为 {language}")
                        .replace("{language}", languageName);
                }
            }
        }

        function chooseLanguage(language, updateUrl) {
            currentLanguage = normaliseLanguage(language) || "zh";
            try {
                window.localStorage.setItem(storageKey, currentLanguage);
            } catch (error) {
                // The URL still keeps the choice when storage is unavailable.
            }

            if (updateUrl) {
                const url = new URL(window.location.href);
                if (currentLanguage === "zh") url.searchParams.delete("lang");
                else url.searchParams.set("lang", currentLanguage);
                window.history.replaceState(null, "", url.href);
            }

            applyLanguage(true);
        }

        const requestedLanguage = normaliseLanguage(new URLSearchParams(window.location.search).get("lang"));
        currentLanguage = requestedLanguage || storedLanguage() || "zh";
        if (requestedLanguage) {
            try {
                window.localStorage.setItem(storageKey, currentLanguage);
            } catch (error) {
                // Internal page links retain the language if storage is unavailable.
            }
        }
        applyLanguage(false);

        document.querySelectorAll("[data-language-option]").forEach(function (option) {
            option.addEventListener("click", function () {
                if (option.dataset.languageOption !== currentLanguage) {
                    chooseLanguage(option.dataset.languageOption, true);
                }
            });
        });

        return {
            refresh: function () {
                applyLanguage(false);
            },
            text: textFor
        };
    }

    function initMenu() {
        const menuButton = document.querySelector("[data-menu-button]");
        const navigation = document.querySelector("[data-navigation]");
        const main = document.querySelector(".ls-main");
        const footer = document.querySelector(".ls-footer");

        if (!menuButton || !navigation) return;

        function isOpen() {
            return menuButton.getAttribute("aria-expanded") === "true";
        }

        function setPageInert(value) {
            [main, footer].forEach(function (element) {
                if (!element) return;
                element.inert = value;
                if (value) element.setAttribute("aria-hidden", "true");
                else element.removeAttribute("aria-hidden");
            });
        }

        function setNavigationAvailability(available) {
            navigation.inert = !available;
            if (available) navigation.removeAttribute("aria-hidden");
            else navigation.setAttribute("aria-hidden", "true");
        }

        function closeMenu(restoreFocus) {
            const wasOpen = isOpen();

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", menuButton.dataset.labelOpen || "Open menu");
            navigation.classList.remove("is-open");
            body.classList.remove("menu-open");
            setPageInert(false);
            if (restoreFocus && wasOpen) menuButton.focus({preventScroll: true});
            setNavigationAvailability(!mobileMenuMedia.matches);
        }

        function openMenu() {
            if (!mobileMenuMedia.matches || isOpen()) return;

            menuButton.setAttribute("aria-expanded", "true");
            menuButton.setAttribute("aria-label", menuButton.dataset.labelClose || "Close menu");
            setNavigationAvailability(true);
            navigation.classList.add("is-open");
            body.classList.add("menu-open");
            setPageInert(true);

            const firstLink = navigation.querySelector("a[href]");
            if (firstLink) firstLink.focus({preventScroll: true});
        }

        function getMenuFocusables() {
            return Array.from(navigation.querySelectorAll("a[href], button:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex='-1'])")).concat(menuButton);
        }

        function handleMenuKeydown(event) {
            if (!isOpen()) return;

            if (event.key === "Escape") {
                event.preventDefault();
                closeMenu(true);
                return;
            }

            if (event.key !== "Tab") return;

            const focusables = getMenuFocusables();
            if (!focusables.length) return;

            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            const active = document.activeElement;

            if (event.shiftKey && (active === first || !focusables.includes(active))) {
                event.preventDefault();
                last.focus({preventScroll: true});
            } else if (!event.shiftKey && active === last) {
                event.preventDefault();
                first.focus({preventScroll: true});
            }
        }

        function syncMenuMode() {
            if (mobileMenuMedia.matches) {
                if (!isOpen()) setNavigationAvailability(false);
            } else {
                closeMenu(false);
                setNavigationAvailability(true);
            }
        }

        menuButton.addEventListener("click", function () {
            if (isOpen()) closeMenu(false);
            else openMenu();
        });

        navigation.addEventListener("click", function (event) {
            const link = event.target.closest("a[href]");
            if (!link) return;

            let localTarget = null;
            try {
                const url = new URL(link.href, window.location.href);
                if (url.origin === window.location.origin && url.pathname === window.location.pathname && url.hash) {
                    localTarget = document.getElementById(decodeURIComponent(url.hash.slice(1)));
                }
            } catch (error) {
                // Navigation still works even if a custom URL cannot be parsed.
            }

            closeMenu(false);
            if (localTarget) {
                window.requestAnimationFrame(function () {
                    if (!localTarget.hasAttribute("tabindex")) localTarget.setAttribute("tabindex", "-1");
                    localTarget.focus({preventScroll: true});
                });
            }
        });

        document.addEventListener("keydown", handleMenuKeydown);
        onMediaChange(mobileMenuMedia, syncMenuMode);
        root.classList.add("menu-ready");
        syncMenuMode();
    }

    function initHeader() {
        const header = document.querySelector("[data-site-header]");
        if (!header) return;

        let framePending = false;
        let scrolled = null;

        function updateHeader() {
            framePending = false;
            const nextScrolled = window.scrollY > 24;
            if (nextScrolled === scrolled) return;
            scrolled = nextScrolled;
            header.classList.toggle("is-scrolled", nextScrolled);
        }

        function scheduleHeaderUpdate() {
            if (framePending) return;
            framePending = true;
            window.requestAnimationFrame(updateHeader);
        }

        updateHeader();
        window.addEventListener("scroll", scheduleHeaderUpdate, {passive: true});
    }

    function initReveals() {
        const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
        if (!revealItems.length) return;

        function revealEverything() {
            revealItems.forEach(function (item) {
                item.classList.add("is-visible");
            });
            root.classList.remove("reveal-ready");
        }

        if (reducedMotionMedia.matches || !("IntersectionObserver" in window)) {
            revealEverything();
            return;
        }

        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            });
        }, {rootMargin: "0px 0px -8% 0px", threshold: 0.06});

        revealItems.forEach(function (item) {
            // Hero content includes the LCP candidates and should never wait on motion.
            if (item.closest(".ls-home-hero, .ls-product-hero")) {
                item.classList.add("is-visible");
            } else {
                revealObserver.observe(item);
            }
        });

        root.classList.add("reveal-ready");

        onMediaChange(reducedMotionMedia, function (event) {
            if (!event.matches) return;
            revealObserver.disconnect();
            revealEverything();
        });
    }

    function initDeferredMedia() {
        document.querySelectorAll('img[loading="lazy"]:not([decoding])').forEach(function (image) {
            image.decoding = "async";
        });

        document.querySelectorAll(".ls-content iframe:not([loading])").forEach(function (frame) {
            frame.loading = "lazy";
        });
    }

    function initMiniProgramCopy(language) {
        const buttons = document.querySelectorAll("[data-copy-mini-program-name]");
        if (!buttons.length) return;

        function fallbackCopy(value) {
            const field = document.createElement("textarea");
            field.value = value;
            field.setAttribute("readonly", "");
            field.style.position = "fixed";
            field.style.opacity = "0";
            document.body.appendChild(field);
            field.select();

            let copied = false;
            try {
                copied = document.execCommand("copy");
            } catch (error) {
                copied = false;
            }
            field.remove();
            return copied;
        }

        buttons.forEach(function (button) {
            button.addEventListener("click", async function () {
                const value = button.dataset.copyMiniProgramName;
                const status = document.querySelector("[data-mini-program-copy-status]");
                let copied = false;

                try {
                    if (navigator.clipboard?.writeText) {
                        await navigator.clipboard.writeText(value);
                        copied = true;
                    }
                } catch (error) {
                    copied = false;
                }

                if (!copied) copied = fallbackCopy(value);
                if (status) {
                    status.textContent = language.text(
                        copied ? "miniProgramNameCopied" : "miniProgramNameCopyFailed",
                        copied ? "已复制“体表面积BSA”，请前往微信搜索。" : "未能自动复制，请手动复制“体表面积BSA”。"
                    );
                }
            });
        });
    }

    function initProductPage(language) {
        const productContent = document.querySelector("[data-product-content]");
        if (!productContent) return;

        const actionArea = document.querySelector("[data-product-actions]");
        const productNavigation = document.querySelector("[data-product-navigation]");
        const productNavigationShell = document.querySelector("[data-product-navigation-shell]");
        const productNavigationScroller = document.querySelector("[data-product-nav-scroller]");
        const previousButton = document.querySelector("[data-product-nav-previous]");
        const nextButton = document.querySelector("[data-product-nav-next]");
        const overview = document.getElementById("ls-overview");
        const overviewLink = document.querySelector("[data-product-overview-link]");
        const sectionLinks = document.querySelector("[data-product-section-links]");
        const sections = Array.from(productContent.querySelectorAll("h2"));
        const navigationSections = sections.filter(function (heading) {
            return !heading.hasAttribute("data-product-navigation-hidden");
        });

        sections.forEach(function (heading, index) {
            heading.id = heading.id || "ls-section-" + (index + 1);
        });

        if (actionArea) {
            const actionFragment = document.createDocumentFragment();
            const buttonCards = Array.from(productContent.querySelectorAll(".kg-button-card")).slice(0, 2);

            buttonCards.forEach(function (card, index) {
                const source = card.querySelector("a");
                if (!source) return;
                const action = source.cloneNode(true);
                action.className = index === 0 ? "ls-button" : "ls-button ls-button--secondary";
                if (action.target === "_blank") {
                    const relationships = new Set((action.rel || "").split(/\s+/).filter(Boolean));
                    relationships.add("noopener");
                    relationships.add("noreferrer");
                    action.rel = Array.from(relationships).join(" ");
                }
                actionFragment.appendChild(action);
                card.hidden = true;
            });

            actionArea.appendChild(actionFragment);

            if (actionArea.children.length === 0 && sections.length) {
                const primaryAction = document.createElement("a");
                primaryAction.className = "ls-button";
                primaryAction.href = "#" + sections[0].id;
                primaryAction.dataset.i18n = actionArea.dataset.i18nFallbackPrimary || "exploreFeatures";
                primaryAction.dataset.i18nDefault = actionArea.dataset.fallbackPrimary || "查看功能";
                primaryAction.textContent = language.text(primaryAction.dataset.i18n, primaryAction.dataset.i18nDefault);

                actionArea.append(primaryAction);
            }

            actionArea.hidden = actionArea.children.length === 0;
        }

        function targetFromProductLink(link) {
            if (!link?.hash) return null;
            try {
                return document.getElementById(decodeURIComponent(link.hash.slice(1)));
            } catch (error) {
                return null;
            }
        }

        function scrollToProductTarget(link, event) {
            const target = targetFromProductLink(link);
            if (!target) return null;

            event?.preventDefault();
            const scrollBehavior = reducedMotionMedia.matches ? "auto" : "smooth";
            target.scrollIntoView({block: "start", behavior: scrollBehavior});
            if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
            target.focus({preventScroll: true});

            if (window.location.hash !== link.hash) {
                window.history.pushState(null, "", link.hash);
            }
            return target;
        }

        Array.from(actionArea?.querySelectorAll("a[href^='#']") || []).forEach(function (link) {
            link.addEventListener("click", function (event) {
                scrollToProductTarget(link, event);
            });
        });

        if (!productNavigation || !productNavigationShell || !productNavigationScroller || !sectionLinks || !sections.length) return;

        const linkMap = new Map();
        const linkFragment = document.createDocumentFragment();

        if (overview && overviewLink) linkMap.set(overview, overviewLink);

        navigationSections.forEach(function (heading) {
            const link = document.createElement("a");
            link.href = "#" + heading.id;
            link.textContent = heading.textContent.trim();
            if (heading.dataset.i18n) {
                link.dataset.i18n = heading.dataset.i18n;
                link.dataset.i18nDefault = heading.getAttribute("data-i18n-default") || heading.textContent.trim();
            }
            linkFragment.appendChild(link);
            linkMap.set(heading, link);
        });

        sectionLinks.appendChild(linkFragment);
        language.refresh();
        productNavigation.hidden = false;

        const navigationLinks = Array.from(productNavigationScroller.querySelectorAll("a[href^='#']"));
        let navigationFramePending = false;

        function updateNavigationControls() {
            navigationFramePending = false;
            const maximumScroll = Math.max(0, productNavigationScroller.scrollWidth - productNavigationScroller.clientWidth);
            const hasOverflow = maximumScroll > 2;
            const canScrollPrevious = hasOverflow && productNavigationScroller.scrollLeft > 2;
            const canScrollNext = hasOverflow && productNavigationScroller.scrollLeft < maximumScroll - 2;

            productNavigationShell.classList.toggle("has-overflow", hasOverflow);
            productNavigationShell.classList.toggle("can-scroll-previous", canScrollPrevious);
            productNavigationShell.classList.toggle("can-scroll-next", canScrollNext);
            if (previousButton) {
                previousButton.hidden = !hasOverflow;
                previousButton.disabled = !canScrollPrevious;
            }
            if (nextButton) {
                nextButton.hidden = !hasOverflow;
                nextButton.disabled = !canScrollNext;
            }
        }

        function scheduleNavigationUpdate() {
            if (navigationFramePending) return;
            navigationFramePending = true;
            window.requestAnimationFrame(updateNavigationControls);
        }

        function scrollNavigation(direction) {
            const distance = Math.max(220, productNavigationScroller.clientWidth * 0.72);
            productNavigationScroller.scrollBy({
                left: direction * distance,
                behavior: reducedMotionMedia.matches ? "auto" : "smooth"
            });
        }

        function keepLinkVisible(link) {
            if (!link) return;
            const scrollerBounds = productNavigationScroller.getBoundingClientRect();
            const linkBounds = link.getBoundingClientRect();
            const edge = 48;
            let distance = 0;

            if (linkBounds.left < scrollerBounds.left + edge) {
                distance = linkBounds.left - scrollerBounds.left - edge;
            } else if (linkBounds.right > scrollerBounds.right - edge) {
                distance = linkBounds.right - scrollerBounds.right + edge;
            }

            if (Math.abs(distance) > 1) {
                productNavigationScroller.scrollBy({
                    left: distance,
                    behavior: reducedMotionMedia.matches ? "auto" : "smooth"
                });
            }
        }

        previousButton?.addEventListener("click", function () {
            scrollNavigation(-1);
        });
        nextButton?.addEventListener("click", function () {
            scrollNavigation(1);
        });
        productNavigationScroller.addEventListener("scroll", scheduleNavigationUpdate, {passive: true});
        window.addEventListener("resize", scheduleNavigationUpdate, {passive: true});
        document.addEventListener("lancet:languagechange", function () {
            scheduleNavigationUpdate();
            keepLinkVisible(activeHeading ? linkMap.get(activeHeading) : null);
        });

        navigationLinks.forEach(function (link) {
            link.addEventListener("click", function (event) {
                const target = scrollToProductTarget(link, event);
                if (target) setActiveHeading(target);
            });
        });

        if ("ResizeObserver" in window) {
            new ResizeObserver(scheduleNavigationUpdate).observe(productNavigationScroller);
        }

        scheduleNavigationUpdate();

        let activeHeading = null;

        function setActiveHeading(heading) {
            if (!heading || heading === activeHeading) return;
            if (activeHeading) {
                const previousLink = linkMap.get(activeHeading);
                previousLink?.classList.remove("is-active");
                previousLink?.removeAttribute("aria-current");
            }
            const nextLink = linkMap.get(heading);
            nextLink?.classList.add("is-active");
            nextLink?.setAttribute("aria-current", "location");
            activeHeading = heading;
            keepLinkVisible(nextLink);
        }

        setActiveHeading(overview || navigationSections[0] || sections[0]);

        let activeSectionFramePending = false;

        function updateActiveSection() {
            activeSectionFramePending = false;
            const activationLine = Math.min(
                productNavigation.getBoundingClientRect().bottom + 24,
                window.innerHeight * 0.35
            );
            let nextHeading = overview || navigationSections[0] || sections[0];

            navigationSections.forEach(function (heading) {
                if (heading.getBoundingClientRect().top <= activationLine) nextHeading = heading;
            });
            setActiveHeading(nextHeading);
        }

        function scheduleActiveSectionUpdate() {
            if (activeSectionFramePending) return;
            activeSectionFramePending = true;
            window.requestAnimationFrame(updateActiveSection);
        }

        window.addEventListener("scroll", scheduleActiveSectionUpdate, {passive: true});
        window.addEventListener("resize", scheduleActiveSectionUpdate, {passive: true});
        document.addEventListener("lancet:languagechange", scheduleActiveSectionUpdate);
        scheduleActiveSectionUpdate();
    }

    function initColorScheme(language) {
        const storageKey = "LANCET_COLOR_SCHEME";
        const valid = ["system", "light", "dark"];
        const buttons = Array.from(document.querySelectorAll("[data-color-scheme-toggle]"));
        if (!buttons.length) return;

        function readScheme() {
            const attr = String(root.getAttribute("data-color-scheme") || "").toLowerCase();
            if (valid.includes(attr)) return attr;
            try {
                const stored = window.localStorage.getItem(storageKey);
                if (valid.includes(stored)) return stored;
            } catch (error) {
                // Storage can be disabled in private browsing contexts.
            }
            return "system";
        }

        function labelKey(scheme) {
            if (scheme === "light") return "themeLight";
            if (scheme === "dark") return "themeDark";
            return "themeSystem";
        }

        function syncTooltips() {
            buttons.forEach(function (button) {
                const scheme = button.getAttribute("data-color-scheme-toggle");
                const label = language.text(labelKey(scheme));
                button.setAttribute("aria-label", label);
                button.setAttribute("title", label);
            });
        }

        function applyScheme(scheme, persist, announce) {
            const next = valid.includes(scheme) ? scheme : "system";
            root.setAttribute("data-color-scheme", next);
            if (persist) {
                try {
                    window.localStorage.setItem(storageKey, next);
                } catch (error) {
                    // Ignore storage failures.
                }
            }
            buttons.forEach(function (button) {
                const active = button.getAttribute("data-color-scheme-toggle") === next;
                button.setAttribute("aria-pressed", String(active));
            });
            syncTooltips();
            if (announce) {
                const status = document.querySelector("[data-language-status]");
                if (status) {
                    status.textContent = language.text("themeChanged", "外观已切换为{theme}")
                        .replace("{theme}", language.text(labelKey(next)));
                }
            }
        }

        buttons.forEach(function (button) {
            button.addEventListener("click", function () {
                const target = button.getAttribute("data-color-scheme-toggle");
                if (target !== readScheme()) applyScheme(target, true, true);
            });
        });

        document.addEventListener("lancet:languagechange", syncTooltips);
        applyScheme(readScheme(), false, false);
    }

    function initLightbox(language) {
        const selector = ".ls-openloupe-hero-visual__mac, .ls-shuttermap-hero-visual img, .ls-shuttermap-shot img, .ls-product-shot img, .kg-image-card .kg-image";
        const images = Array.from(document.querySelectorAll(selector)).filter(function (image) {
            return !image.closest("a");
        });
        if (!images.length || typeof HTMLDialogElement === "undefined") return;

        const dialog = document.createElement("dialog");
        dialog.className = "ls-lightbox";
        dialog.setAttribute("aria-modal", "true");
        dialog.setAttribute("aria-label", language.text("lightboxLabel", "图片预览"));
        dialog.innerHTML =
            '<div class="ls-lightbox__frame">' +
                '<img class="ls-lightbox__img" alt="">' +
                '<p class="ls-lightbox__caption"></p>' +
                '<button class="ls-lightbox__close" type="button" data-lightbox-close></button>' +
            "</div>";
        document.body.appendChild(dialog);

        const previewImage = dialog.querySelector(".ls-lightbox__img");
        const previewCaption = dialog.querySelector(".ls-lightbox__caption");
        const closeButton = dialog.querySelector("[data-lightbox-close]");
        let triggerElement = null;

        function updateCloseLabel() {
            dialog.setAttribute("aria-label", language.text("lightboxLabel", "图片预览"));
            closeButton.textContent = "× " + language.text("lightboxClose", "关闭预览");
        }

        function openLightbox(image) {
            triggerElement = image;
            previewImage.src = image.currentSrc || image.src;
            previewImage.alt = image.alt || "";
            const figcaption = image.closest("figure")?.querySelector("figcaption");
            const captionText = figcaption ? figcaption.textContent.trim() : (image.alt || "");
            previewCaption.textContent = captionText;
            previewCaption.hidden = !captionText;
            updateCloseLabel();
            dialog.showModal();
            closeButton.focus({preventScroll: true});
        }

        function closeLightbox() {
            if (dialog.open) dialog.close();
        }

        closeButton.addEventListener("click", closeLightbox);
        dialog.addEventListener("click", function (event) {
            if (event.target === dialog) closeLightbox();
        });
        dialog.addEventListener("close", function () {
            if (triggerElement && typeof triggerElement.focus === "function") {
                triggerElement.focus({preventScroll: true});
            }
            triggerElement = null;
        });

        images.forEach(function (image) {
            image.setAttribute("data-zoomable-image", "");
            image.setAttribute("tabindex", "0");
            image.setAttribute("role", "button");
            image.addEventListener("click", function () {
                openLightbox(image);
            });
            image.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openLightbox(image);
                }
            });
        });

        document.addEventListener("lancet:languagechange", updateCloseLabel);
        updateCloseLabel();
    }

    function initPointerSheen() {
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
        if (!finePointer.matches || reducedMotionMedia.matches) return;

        const cards = Array.from(document.querySelectorAll(".ls-home-now, .ls-product-card"));
        cards.forEach(function (card) {
            let rect = null;
            let framePending = false;
            let clientX = 0;
            let clientY = 0;

            function flushSheen() {
                framePending = false;
                if (!rect) rect = card.getBoundingClientRect();
                card.style.setProperty("--mx", (clientX - rect.left) + "px");
                card.style.setProperty("--my", (clientY - rect.top) + "px");
            }

            card.addEventListener("pointerenter", function () {
                rect = card.getBoundingClientRect();
            }, {passive: true});

            card.addEventListener("pointerleave", function () {
                rect = null;
            }, {passive: true});

            card.addEventListener("pointermove", function (event) {
                if (reducedMotionMedia.matches) return;
                clientX = event.clientX;
                clientY = event.clientY;
                if (!framePending) {
                    framePending = true;
                    window.requestAnimationFrame(flushSheen);
                }
            }, {passive: true});
        });
    }

    const language = initLanguage();
    initColorScheme(language);
    initMenu();
    initHeader();
    initReveals();
    initDeferredMedia();
    initMiniProgramCopy(language);
    initProductPage(language);
    initLightbox(language);
    initPointerSheen();
}());
