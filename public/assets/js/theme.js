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
            heroLead: "柳叶刀科技工作室（Lancet Studio）由独立开发者运营，开发和维护临床计算、科研成像与摄影工作流应用。",
            heroSecondary: "了解工作室",
            currentBuild: "App Store 已上架 · iPhone / iPad / Mac",
            currentProduct: "已发布产品",
            shutterMapPromoBadge: "新年限时特惠",
            shutterMapPromoPrice: "¥48",
            shutterMapPromoOriginal: "¥68",
            shutterMapPromoEndsShort: "截至 2027-01-10 · 一次购买无订阅",
            shutterMapPromoMeta: "全球同步 7 折，一次购买解锁三端，截至 2027 年 1 月 10 日",
            shutterMapCardPromo: "新年限时特惠 ¥48（原价 ¥68，截至 2027-01-10）",
            shutterMapNoticePromo: "新年限时特惠进行中：2027 年 1 月 10 日前一次性买断仅需 ¥48（原价 ¥68，海外同步享约 7 折），活动结束后自动恢复原价。",
            heroShutterMapSummary: "ShutterMap 使用 iPhone 或 iPad 记录拍摄位置，并可在 iPhone、iPad 或 Mac 上管理 GPX、匹配照片和视频，再按需写入位置与创作者信息。",
            viewProgress: "查看并下载",
            productsDescription: "查看各产品的功能、适用设备和获取方式。",
            aboutLead: "柳叶刀科技工作室（Lancet Studio）由独立开发者运营，围绕明确的使用场景开发和维护软件，并对产品范围、验证与发布负责。",
            aboutBody: "工作室负责需求分析、界面设计、代码实现、测试与文档，并使用人工智能工具辅助资料整理和开发工作。产品判断、质量审核与最终发布仍由工作室完成。",
            aboutBodyTwo: "验证方法按产品用途确定。计算功能重点核对公式来源、计算过程和使用边界；科研成像与摄影工具重点检查格式解码、视觉匹配、权限、数据存放、原文件保护和写入结果。",
            aboutFocus: "产品功能、适用设备及数据处理方式在对应产品页面中说明。",
            contactStudio: "联系工作室",
            faqTitle: "开发与使用边界",
            faqWhoTitle: "开发与审核",
            faqWhoBody: "Lancet Studio 负责产品方向、功能范围、质量审核与发布。人工智能工具用于辅助资料整理、设计、开发、测试和文档，不替代最终判断。",
            faqReleaseTitle: "获取产品",
            faqReleaseBody: "BSA 可通过微信小程序使用。ShutterMap 和 OpenLoupe 可从 App Store 获取，适用于 iPhone、iPad 与 Mac，价格、试用条款和系统要求以商店页面为准。OpenLoupe、OpenBLT2、OpenWB、ShutterMap 与 ShutterSeek 均采用 Apache-2.0 开源，Mac 社区版可从 GitHub Releases 免费下载；OpenWB、OpenBLT2 与 ShutterSeek 的 Mac App Store 版正在审核中。",
            faqDataTitle: "数据与文件",
            faqDataBody: "BSA 的计算在设备本地完成，只保存公式、方案和显示方式等偏好，不保存当次计算输入。ShutterMap 的位置及受支持设置可通过用户本人的私人 iCloud 同步；照片默认导出副本，视频更新元数据时不转码画面或音频。OpenLoupe、OpenBLT2、OpenWB 与 ShutterSeek 均在设备本地离线处理图像与原片。",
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
            bsaHeroAlt: "体表面积 BSA 微信小程序功能介绍",
            learnBsa: "查看 BSA",
            openMiniProgram: "查看微信小程序码",
            closeMiniProgramCode: "关闭小程序码",
            miniProgramCodeAlt: "体表面积BSA 微信小程序码",
            miniProgramScan: "用微信扫一扫，或在微信内长按识别。",
            bsaAccessTitle: "打开 BSA 小程序",
            bsaAccessBody: "用微信扫描小程序码，或在微信的“小程序”中搜索下方名称。",
            miniProgramSearchLabel: "微信搜索：",
            copyMiniProgramName: "复制小程序名称",
            miniProgramNameCopied: "已复制“体表面积BSA”，请前往微信搜索。",
            miniProgramNameCopyFailed: "未能自动复制，请手动复制“体表面积BSA”。",
            openBLT2Status: "GitHub 开源发布 · macOS",
            openBLT2Title: "OpenBLT2",
            openBLT2DisplayName: "小动物活体成像阅片器",
            openBLT2HeroHeadline: "在 Mac 上查看活体发光叠图、统一标尺与 ROI",
            openBLT2Summary: "面向小动物活体成像的原生 macOS 阅片器。打开 BLT2 与单通道 16 位发光 TIFF，支持明场叠图、全组统一标尺拼图与定量 ROI 统计，全程本地离线运行。",
            viewOpenBLT2: "查看 OpenBLT2",
            openBLT2DownloadGitHub: "前往 GitHub 下载",
            openBLT2SeeCapabilities: "了解核心功能",
            openBLT2ViewSource: "查看开源代码",
            openBLT2PrivacyLink: "查看隐私说明",
            openBLT2SupportLink: "联系产品支持",
            openBLT2HeroArtLabel: "OpenBLT2 活体发光叠图与统一色标示意图",
            openBLT2ArtCaption: "明场叠图 · 统一标尺 · 离线",
            openBLT2HeroFactsLabel: "OpenBLT2 产品特点",
            openBLT2HeroFactNative: "Apache-2.0 开源 · 原生 Swift 与 SwiftUI",
            openBLT2HeroFactOffline: "100% 本地离线 · 无网络权限",
            openBLT2HeroFactResearch: "统一标尺拼图 · 定量 ROI",
            openBLT2HeroInterfaceLabel: "OpenBLT2 在 Mac 上查看明场与发光叠图的真实界面",
            openBLT2MacScreenshotAlt: "OpenBLT2 显示模拟样本的明场图、发光信号和色标",
            openBLT2HeroInterfaceCaption: "明场与 16 位发光信号实时叠图、伪彩标尺调节与椭圆/矩形 ROI 定量统计。",
            openBLT2CapabilitiesTitle: "面向小动物活体成像的原生工作流",
            openBLT2CapabilitiesBody: "基于纯 Swift 与 SwiftUI 构建，直接打开 BLT2 文件夹或单通道 16 位发光 TIFF，全程本地离线处理。",
            openBLT2CapOverlayTitle: "明场与发光叠图",
            openBLT2CapOverlayBody: "自动配对明场与发光通道，支持叠图、纯发光、透明层与明场视图切换，提供多种伪彩色表与阈值透明调节。",
            openBLT2CapScaleTitle: "全组统一色标拼图",
            openBLT2CapScaleBody: "为多份样本设置相同的线性或对数（Log10）色标上下限，并排生成带色标条的拼图，避免不同组别色标不一致。",
            openBLT2CapRoiTitle: "定量 ROI 统计",
            openBLT2CapRoiBody: "支持椭圆与矩形 ROI 区域测量，实时计算总计、超阈值和、均值、峰值与像素面积，一键复制统计表格。",
            openBLT2CapExportTitle: "交互式裁切与出版级导出",
            openBLT2CapExportBody: "按 ⇧⌘K 在完整原图上拖拽四边四角或输入像素边距，全组按比例裁切并批量导出 300 DPI PNG、无损 LZW TIFF、原始未裁切 16 位 TIFF 与 UTF-8 CSV/TSV 表格，不改写原始文件。",
            openBLT2GridEyebrow: "多样本对比",
            openBLT2GridTitle: "全组统一标尺，直观并排比较",
            openBLT2GridBody: "勾选多份样本后自动切换至全组统一标尺，可按线性或对数刻度调节上下限，并在曝光时长不一致时主动提示。",
            openBLT2GridPointOne: "支持 BLT 彩虹、IVIS、Inferno、Magma、Viridis 等多套伪彩",
            openBLT2GridPointTwo: "支持侧栏拖拽排序样本，拼图、批量导出与单图视图同步跟随",
            openBLT2GridPointThree: "导出图片自带标尺色带与样本标签，支持原生中英双语切换与撤销/重做",
            openBLT2GridNote: "原始 16 位计数数据全程保持只读，显示调节与 ROI 统计均基于原始数值计算。",
            openBLT2GridScreenshotAlt: "OpenBLT2 用统一色标并排显示九个模拟样本",
            openBLT2GridScreenshotCaption: "多份样本共用统一色标范围，快速完成组间信号强度对比与导出。",
            openBLT2TrustTitle: "本地隐私与开源说明",
            openBLT2TrustBody: "OpenBLT2 专为科研与教学成像整理设计，采用 macOS 沙盒隔离与完全离线架构。",
            openBLT2TrustOfflineTitle: "100% 本地离线与沙盒",
            openBLT2TrustOfflineBody: "开启 macOS App Sandbox 且不申请网络权限，图像读取、伪彩合成、ROI 统计与导出均在本机完成，不上传任何实验文件。",
            openBLT2TrustOpenSourceTitle: "Apache-2.0 开源",
            openBLT2TrustOpenSourceBody: "GitHub 提供 Apache-2.0 许可的源代码和免费的 Mac 通用版安装包。",
            openBLT2TrustReadonlyTitle: "原始文件只读保护",
            openBLT2TrustReadonlyBody: "只读取用户授权打开的目录与文件，所有导出结果均写入独立副本，避免覆盖原始仪器记录。",
            openBLT2TrustScopeTitle: "科研与教学用途",
            openBLT2TrustScopeBody: "OpenBLT2 仅用于生命科学科研与教学图像查看整理，并非医疗器械，不用于临床诊断。",
            openBLT2AvailabilityTitle: "下载与系统要求",
            openBLT2AvailabilityBody: "OpenBLT2 适用于 macOS 14 及以上版本的 Apple 芯片和 Intel Mac。GitHub 开源版免费开放全部功能，无需内购，未使用 Apple 开发者证书签名或公证，请在下载页核对校验值。Mac App Store 官方签名版（3 天免费试用与一次性买断，无订阅）正在审核中，上线后将补充商店入口。",
            openWBStatus: "GitHub 开源发布 · macOS",
            openWBTitle: "OpenWB",
            openWBDisplayName: "Western Blot 曝光图工作台",
            openWBHeroHeadline: "纯原生无损 Western Blot 曝光图工作台",
            openWBSummary: "原生 macOS Western Blot 曝光图工作台。支持 FCZ、SCN、MSCN、1SC 和 16 位 TIFF/PNG，提供自适应全局色阶、360° 自由旋转、泳道标注与 Marker 对齐，不含局部笔刷。",
            viewOpenWB: "查看 OpenWB",
            openWBDownloadGitHub: "前往 GitHub 下载",
            openWBSeeFormats: "查看支持格式",
            openWBViewSource: "查看开源代码",
            openWBPrivacyLink: "查看隐私说明",
            openWBSupportLink: "联系产品支持",
            openWBHeroArtLabel: "OpenWB Western Blot 曝光条带与无损色阶示意图",
            openWBArtCaption: "16 位曝光图 · 无损色阶 · 离线",
            openWBHeroFactsLabel: "OpenWB 产品特点",
            openWBHeroFactIntegrity: "仅全局色阶 · 无局部淡化或增强笔刷",
            openWBHeroFactOffline: "100% 本地离线 · 原像素只读",
            openWBHeroFactLicense: "Apache-2.0 开源 · GitHub 免费下载",
            openWBHeroInterfaceLabel: "OpenWB 在 Mac 上进行 16 位曝光图无损色阶调节的真实界面",
            openWBMacScreenshotAlt: "Mac 版 OpenWB 展示 128 段对数直方图、全局色阶滑杆与 Western Blot 曝光图的主界面",
            openWBHeroInterfaceCaption: "自适应 128 段对数直方图与 16 位全局无损色阶调节，支持 360° 非破坏性自由旋转并完整保留原始传感器灰度。",
            openWBFormatsTitle: "直读主流仪器曝光原图，只做全局无损调节",
            openWBFormatsBody: "OpenWB 基于纯 Swift 与 SwiftUI 原生重构，支持常见 Western Blot 成像仪原始格式与 16 位灰度图，原始像素全程保持不可变，不含任何局部淡化或局部增强笔刷。",
            openWBFormatInstrumentTitle: "仪器原始曝光格式",
            openWBFormatInstrumentBody: "可在本机读取 FluorChem E（.fcz）、Bio-Rad Image Lab（.scn / .mscn）和 Quantity One（.1sc）文件，另提供试验性的 .clx 支持。",
            openWBFormatRasterTitle: "通用 8/16 位图像与压缩包",
            openWBFormatRasterBody: "支持多页 TIFF、PNG、JPEG、BMP、WebP 和 ZIP 归档导入，可检查图像尺寸和解压大小。",
            openWBFormatLevelsTitle: "自适应全局色阶与 360° 自由旋转",
            openWBFormatLevelsBody: "按 16 位灰度分布自适应展开暗部细节，配合 128 段对数直方图、全局中间调、反相与原图对比；支持画布拖拽、触控板双指扭转与 0.1° 微调自由旋转，±90°/180° 无损置换，任意角度基于原像素单次重采样并以膜边界中位灰度补边。",
            openWBFormatExportTitle: "多模式安全导出",
            openWBFormatExportBody: "支持保存 .openwb 项目（兼容旧版 .magicwb）、无标注显示副本、8/16 位灰度 TIFF、多通道 Merge 合并图与派生 .scn/.fcz 或 ZIP 归档，严格禁止覆盖原件。",
            openWBLanesEyebrow: "泳道与 Marker",
            openWBLanesTitle: "泳道标注、Marker 对齐与清晰排版",
            openWBLanesBody: "在不触碰曝光底图的前提下，快速标定泳道编号与样本名称，并导入独立的 16 位分子量 Marker 图像进行位置、缩放与透明度对齐。",
            openWBLanesPointOne: "画布点选标注与右侧泳道表格实时联动编辑",
            openWBLanesPointTwo: "支持鼠标拖拽与方向键像素级微调 Marker 位置",
            openWBLanesPointThree: "导出时可自由决定是否叠加泳道文字与 Marker 图层",
            openWBLanesNote: "所有显示参数、泳道标签与 Marker 对齐状态均可独立保存为 .openwb 项目文件，方便随时复查。",
            openWBLanesScreenshotAlt: "OpenWB 在画布上标注泳道编号、对齐 Marker 并编辑泳道表格的工作区界面",
            openWBLanesScreenshotCaption: "泳道标注与 16 位 Marker 叠合均以非破坏图层保存，随时一键隐藏或复核原始底图。",
            openWBTrustTitle: "数据诚信与本地安全边界",
            openWBTrustBody: "色阶调节作用于整张图像的显示，标注和原始曝光图分开保存。",
            openWBTrustIntegrityTitle: "无局部笔刷 · 原始像素不可变",
            openWBTrustIntegrityBody: "移除全部局部淡化与局部增强功能，所有调节仅作用于整张图像的全局显示查找表，并自动标记派生导出文件以保留溯源信息。",
            openWBTrustOfflineTitle: "100% 本地离线与沙盒",
            openWBTrustOfflineBody: "开启 macOS App Sandbox 且不申请网络权限，所有曝光图像解码、渲染与导出均在本地完成，不含广告或第三方统计。",
            openWBTrustOpenSourceTitle: "Apache-2.0 开源",
            openWBTrustOpenSourceBody: "GitHub 提供 Apache-2.0 许可的源代码和免费的 Mac 通用版安装包。",
            openWBTrustScopeTitle: "科研与教学用途",
            openWBTrustScopeBody: "OpenWB 仅用于生物医学科研与教学中的蛋白印迹图像查看与整理，并非医疗器械，不可用于临床诊断。",
            openWBAvailabilityTitle: "下载与系统要求",
            openWBAvailabilityBody: "OpenWB 适用于 macOS 14 及以上版本的 Apple 芯片和 Intel Mac。GitHub 开源版免费开放全部功能，无需内购，未使用 Apple 开发者证书签名或公证，请在下载页核对校验值。Mac App Store 官方签名版（72 小时免费试用与一次性买断，无订阅）正在审核中，上线后将补充商店入口。",
            shutterSeekStatus: "GitHub 开源发布 · macOS（App Store 审核中）",
            shutterSeekTitle: "ShutterSeek",
            shutterSeekDisplayName: "摄影原片反查工具",
            shutterSeekHeroHeadline: "按画面内容反查相机 RAW 原片",
            shutterSeekSummary: "面向摄影师的原生 macOS 原片反查工具。按画面内容将修图、微信压缩回图或截图匹配到相机 RAW 或原片，并排同步放大核对后安全导出副本，全程本机离线运行。",
            viewShutterSeek: "查看 ShutterSeek",
            shutterSeekDownloadGitHub: "前往 GitHub 下载",
            shutterSeekViewSource: "查看开源代码",
            shutterSeekSeeWorkflow: "了解匹配流程",
            shutterSeekSupportPageLink: "使用支持",
            shutterSeekPrivacyLink: "隐私政策",
            shutterSeekSupportLink: "联系产品支持",
            shutterSeekHeroFactsLabel: "ShutterSeek 产品特点",
            shutterSeekHeroFactVisual: "按画面匹配 · 不依赖文件名",
            shutterSeekHeroFactOffline: "100% 本地离线 · 沙盒运行",
            shutterSeekHeroFactReadonly: "只写副本 · 源文件保持不变",
            shutterSeekHeroInterfaceLabel: "ShutterSeek 在 Mac 上并排核对图片与候选 RAW 原片的真实界面",
            shutterSeekReviewScreenshotAlt: "Mac 版 ShutterSeek 并排核对选片与候选 RAW 原片及底部候选列表的主界面",
            shutterSeekHeroInterfaceCaption: "左侧查看核对进度，主画面并排比对图片与候选原片，底部列出前 6 个候选与相似度评分。",
            shutterSeekWorkflowTitle: "从回图到原片，四个步骤",
            shutterSeekWorkflowBody: "无需依赖原始文件名，在 Mac 上直接按画面内容完成检索、核对与安全导出。",
            shutterSeekStepOneTitle: "选择图片与原片",
            shutterSeekStepOneBody: "在“图片”栏拖入客户回图、修图或截图，在“原片”栏选择相机 RAW 或原片文件夹。",
            shutterSeekStepTwoTitle: "按画面自动检索",
            shutterSeekStepTwoBody: "在本机提取画面明暗与纹理特征，自动跳过截图白边或界面元素，也可手动框选照片区域。",
            shutterSeekStepThreeTitle: "并排放大核对",
            shutterSeekStepThreeBody: "并排查看图片与候选原片，按需开启 2.4× 同步放大检查连拍细节后逐张确认或批量确认。",
            shutterSeekStepFourTitle: "预览并导出副本",
            shutterSeekStepFourBody: "选择导出目录与命名方式，逐对预览最终文件名后仅写入副本，原文件保持不变。",
            shutterSeekCapabilitiesTitle: "为修图回图与选片交付设计的匹配细节",
            shutterSeekCapabilitiesBody: "针对压缩画质、调色变化、带边框截图与相似连拍做了多尺度比对和明确的人工确认边界。",
            shutterSeekCapFormatsTitle: "支持主流相机 RAW 与常见格式",
            shutterSeekCapFormatsBody: "支持 CR2、CR3、ARW、NEF、RAF、ORF、RW2、DNG 等 28 种常见 RAW 扩展名，以及 JPEG、HEIC、PNG、TIFF 和 WebP；默认“仅匹配 RAW”，可随时关闭以匹配 JPEG / HEIC 原片。",
            shutterSeekCapFramingTitle: "应对压缩、裁切与带边框截图",
            shutterSeekCapFramingBody: "结合全局明暗与局部纹理特征查找候选，自动识别截图中的照片主体；遇到带聊天界面或复杂边框的图片时，可用 ⇧⌘K 手动框选照片区域并重新匹配。",
            shutterSeekCapReviewTitle: "2.4× 同步放大与状态筛选",
            shutterSeekCapReviewBody: "侧栏按全部、待核对、已确认、已跳过筛选进度，底部提供前 6 个候选与相似度评分；按 ⌘0 同步放大并联动平移核对连拍焦平面，支持完整撤销与重做。",
            shutterSeekCapGuardTitle: "克制的批量确认边界",
            shutterSeekCapGuardBody: "仅在整图相似度高且明显领先次优候选时开放批量确认；单一候选与仅靠局部裁切相似找到的候选均需逐张确认，并阻止同一文件与自身匹配。",
            shutterSeekExportEyebrow: "安全导出",
            shutterSeekExportTitle: "三种导出方式，统一命名，只写副本",
            shutterSeekExportBody: "确认匹配后，可把图片复制到对应 RAW 文件夹、把 RAW 复制到对应图片文件夹，或把两者复制到新建的“已匹配”文件夹，并自由选择跟随原片名或跟随图片名。",
            shutterSeekExportPointOne: "导出前逐对预览每个副本的输出路径与最终文件名",
            shutterSeekExportPointTwo: "写入前校验文件指纹，若原片或图片在匹配后变动则中止提醒",
            shutterSeekExportPointThree: "也支持菜单栏“仅复制原片到…”，重名副本自动编号不覆盖",
            shutterSeekExportNote: "采用独占原子写入与失败回滚机制，APFS 与 exFAT 移动硬盘均可安全导出，源文件始终保持不变。",
            shutterSeekExportScreenshotAlt: "Mac 版 ShutterSeek 的导出匹配文件窗口，显示三种导出方式、命名方式与逐对文件名预览",
            shutterSeekExportScreenshotCaption: "预览每对图片与原片的导出名称，确认无误后再统一创建副本。",
            shutterSeekTrustTitle: "本地隐私与文件安全",
            shutterSeekTrustBody: "ShutterSeek 在 macOS App Sandbox 下完全离线运行，不要求登录账号，也不申请任何网络权限。",
            shutterSeekTrustOfflineTitle: "100% 本地离线与沙盒",
            shutterSeekTrustOfflineBody: "只读取你在系统面板或拖放中主动授权的图片与文件夹，所有解码、视觉比对与副本写入均在 Mac 本机完成。",
            shutterSeekTrustNoCollectTitle: "不收集照片与元数据",
            shutterSeekTrustNoCollectBody: "Lancet Studio 不会收集、上传、出售或分享你的照片、文件名、路径、EXIF 元数据或匹配结果，不含广告或第三方统计。",
            shutterSeekTrustOriginalsTitle: "源文件只读保护",
            shutterSeekTrustOriginalsBody: "仅在目标位置创建新副本，绝不重命名或覆盖原有图片与相机原片；新建匹配或退出应用即清除当前会话记录。",
            shutterSeekTrustNativeTitle: "纯原生 Swift 与 SwiftUI",
            shutterSeekTrustNativeBody: "基于 macOS 原生 ImageIO 与 Accelerate 框架构建，RAW 预览能力与系统相机格式支持保持一致，支持 Apple 芯片与 Intel Mac。",
            shutterSeekAvailabilityTitle: "获取方式与系统要求",
            shutterSeekAvailabilityBody: "ShutterSeek 适用于 macOS 14 及以上版本的 Apple 芯片和 Intel Mac。GitHub Releases 免费提供基于 Apache-2.0 开源的通用架构 Mac 安装包（无签名，请在下载页核对校验值）；Mac App Store 官方签名版（中国大陆 ¥38 一次性买断，无订阅）正在审核中，过审上线后将补充商店链接。",
            shutterMapStatus: "iPhone / iPad / Mac · App Store 与 GitHub",
            shutterMapTitle: "ShutterMap｜快门地图",
            shutterMapDisplayName: "快门地图",
            shutterMapHeroHeadline: "为照片与视频补全拍摄地点",
            shutterMapSummary: "用 iPhone 或 iPad 记录地点，再在 iPhone、iPad 或 Mac 上按拍摄时间完成匹配。也可按日期管理轨迹、导入或导出 GPX，并按需写入创作者信息。",
            openLoupeStatus: "iPhone / iPad / Mac · App Store 与 GitHub",
            openLoupeTitle: "OpenLoupe",
            openLoupeDisplayName: "全景病理与多色荧光阅片器",
            openLoupeHeroHeadline: "在 Mac、iPhone 与 iPad 上流畅浏览全景病理与多色荧光切片",
            openLoupeSummary: "适用于 Mac、iPhone 和 iPad 的显微切片阅片器。支持 MRXS、SVS、NDPI、OME-TIFF 与金字塔 TIFF，在设备上读取和渲染切片，仅供科研与教学使用。",
            viewOpenLoupe: "查看 OpenLoupe",
            openLoupeDownloadGitHub: "GitHub 下载 Mac 版",
            openLoupeSeeFormats: "查看支持格式",
            openLoupeViewSource: "查看开源代码",
            openLoupePrivacyLink: "查看隐私说明",
            openLoupeSupportLink: "联系产品支持",
            openLoupeHeroArtLabel: "OpenLoupe 显微切片与多色荧光视野示意图",
            openLoupeArtCaption: "全景切片 · 多色荧光 · 离线",
            openLoupeHeroFactsLabel: "OpenLoupe 产品特点",
            openLoupeHeroFactNative: "Apache-2.0 开源 · 纯原生 Swift 与 Metal",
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
            openLoupeWorkflowEyebrow: "明场与导出",
            openLoupeWorkflowTitle: "明场调色、固定尺寸取景与无损导出",
            openLoupeWorkflowBody: "明场切片支持亮度、对比度、Gamma 与饱和度实时调节及内嵌 ICC 开关（GPU 渲染与导出一致）；在 Mac、iPhone 与 iPad 上均提供统一的取景与无损导出流程。",
            openLoupeWorkflowPointOne: "鼠标滚轮定点缩放、触控板与双指捏合、基于 MPP 的实时 µm/mm 标尺与微缩导航图",
            openLoupeWorkflowPointTwo: "统一“截图与导出”面板（⌘E / C），支持当前视野、框选及像素/微米固定尺寸取景",
            openLoupeWorkflowPointThree: "无损导出 1×、2×、4× 与 1:1 原始像素 PNG 或 TIFF，支持自定义文件名、固定目录按序保存与中英实时切换",
            openLoupeWorkflowNote: "切片信息面板集中展示像素尺寸、物理尺寸、物镜倍率、压缩方式与缩略图、宏观图、标签图；iPhone 与 iPad 支持从“文件”打开切片或 MRXS 数据文件夹。",
            openLoupeBrightfieldScreenshotAlt: "OpenLoupe 浏览明场 Aperio SVS 切片并展示切片信息与附属图像的界面",
            openLoupeBrightfieldScreenshotCaption: "明场病理切片浏览、切片元数据核查与缩略图、宏观图、标签图查看。",
            openLoupeTrustTitle: "本地隐私与使用边界",
            openLoupeTrustBody: "OpenLoupe 面向科研与教学显微图像浏览设计，在系统架构层面隔绝网络访问并明示用途边界。",
            openLoupeTrustOfflineTitle: "100% 本地离线与沙盒",
            openLoupeTrustOfflineBody: "开启 macOS App Sandbox 且不申请网络权限。所有切片读取、解码与 GPU 渲染仅在本地完成，文件不会离开设备，也不包含广告或统计。",
            openLoupeTrustOpenSourceTitle: "Apache-2.0 开源与零外部依赖",
            openLoupeTrustOpenSourceBody: "项目采用 Apache-2.0 协议开源，仅依赖苹果系统框架与 zlib，无需安装额外运行库，代码可公开查阅或从源码自行构建。",
            openLoupeTrustScopeTitle: "仅用于科研与教学",
            openLoupeTrustScopeBody: "OpenLoupe 仅用于医学科研、教学与一般显微图像浏览，并非医疗器械，不可用于临床病理诊断或医疗决策。",
            openLoupeTrustMiraxTitle: "MRXS 切片打开方式",
            openLoupeTrustMiraxBody: "每张 .mrxs 切片需与同名数据文件夹（含 Slidedat.ini 与数据文件）同目录存放；在沙盒模式下直接拖入同名数据文件夹即可一步完成授权与打开。",
            openLoupeAvailabilityTitle: "下载与系统要求",
            openLoupeAvailabilityBody: "iPhone、iPad 和 Mac 通用版可从 App Store 获取，提供 Apple 官方签名、3 天全功能免费试用与一次性买断（无订阅，价格与兼容性以商店页面为准）。GitHub Releases 另提供免费开源的 Mac 通用版（需 macOS 14 及以上，支持 Apple 芯片与 Intel Mac，未使用 Apple 开发者证书签名）。",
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
            shutterMapAvailabilityTitle: "14 天完整功能试用与开源获取",
            shutterMapAvailabilityBody: "ShutterMap 适用于 iPhone、iPad 与 Mac。App Store 官方版提供 14 天完整功能试用，试用结束后可一次购买“完整访问”（无订阅、不自动续费；需 iOS/iPadOS 18+ 或 macOS 15+，兼容性以商店页面为准）。GitHub Releases 另提供基于 Apache-2.0 的源代码与免费无签名 Mac 通用版。",
            shutterMapDownloadGitHub: "GitHub 下载 Mac 版",
            shutterMapViewSource: "查看开源代码",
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
            navBsaOpen: "打开小程序",
            navBsaCalc: "BSA 计算",
            navBsaRegimens: "方案与剂量",
            navBsaUse: "使用与数据",
            navFeatures: "核心功能",
            navCompare: "并排比较",
            navPrivacy: "隐私与开源",
            navFormats: "支持格式",
            navFluorescence: "荧光调色",
            navViewing: "阅片工具",
            navBoundaries: "隐私与使用",
            navLanes: "泳道与排版",
            navIntegrity: "数据安全",
            navWorkflow: "使用流程",
            navRecord: "记录地点",
            navMatch: "匹配照片",
            navOriginals: "原件与数据",
            navExport: "安全导出",
            shutterPrivacyTitle: "ShutterMap 隐私政策",
            shutterSeekPrivacyTitle: "ShutterSeek 隐私政策",
            shutterSeekSupportTitle: "ShutterSeek 使用支持",
            liuyedaoPrivacyTitle: "柳叶刀隐私政策",
            liuyedaoSupportTitle: "柳叶刀支持",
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
            footerTagline: "面向临床计算、科研成像与摄影工作流的独立软件工作室。",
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
            domainBlots: "蛋白印迹",
            domainImaging: "活体成像",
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
            heroLead: "Lancet Studio (柳叶刀科技工作室) is run by an independent developer, building and maintaining apps for clinical calculations, research imaging, and photography workflows.",
            heroSecondary: "About the studio",
            currentBuild: "App Store · iPhone, iPad & Mac",
            currentProduct: "Released product",
            shutterMapPromoBadge: "New Year Offer",
            shutterMapPromoPrice: "$6.99",
            shutterMapPromoOriginal: "$9.99",
            shutterMapPromoEndsShort: "Ends Jan 10, 2027 · One-time purchase",
            shutterMapPromoMeta: "30% off worldwide, unlocks iPhone, iPad & Mac · Ends Jan 10, 2027",
            shutterMapCardPromo: "New Year offer: $6.99 (reg. $9.99, ends Jan 10, 2027)",
            shutterMapNoticePromo: "Limited-time New Year offer: one-time lifetime unlock is $6.99 (reg. $9.99, 30% off worldwide) through Jan 10, 2027, then returns to the standard price automatically.",
            heroShutterMapSummary: "ShutterMap records shooting locations on iPhone or iPad, then manages GPX, matches photos and videos, and writes location and creator metadata on iPhone, iPad, or Mac.",
            viewProgress: "View and download",
            productsDescription: "Explore each product’s features, supported devices, and download options.",
            aboutLead: "Lancet Studio (柳叶刀科技工作室) is run by an independent developer. It builds and maintains software for defined use cases and remains responsible for product scope, verification, and release.",
            aboutBody: "The studio handles requirements, interface design, implementation, testing, and documentation, with AI tools assisting research and development work. Product decisions, quality review, and final release remain the studio's responsibility.",
            aboutBodyTwo: "Verification follows the product's purpose. Calculation features require checks of source formulas, calculation behavior, and use limits. Research imaging and photography tools require checks of format decoding, visual matching, permissions, storage, original-file protection, and write results.",
            aboutFocus: "Each product page explains its features, supported devices, and data handling.",
            contactStudio: "Contact the studio",
            faqTitle: "Development and use boundaries",
            faqWhoTitle: "Development and review",
            faqWhoBody: "Lancet Studio is responsible for product direction, feature scope, quality review, and release. AI tools assist research, design, development, testing, and documentation but do not replace final judgment.",
            faqReleaseTitle: "Get the products",
            faqReleaseBody: "Search for BSA in WeChat. ShutterMap and OpenLoupe are available on the App Store for iPhone, iPad, and Mac. See the store listings for prices, trial terms, and compatibility. All five native apps—OpenLoupe, OpenBLT2, OpenWB, ShutterMap, and ShutterSeek—are open-source under Apache-2.0 with free Mac builds on GitHub Releases; Mac App Store builds of OpenWB, OpenBLT2, and ShutterSeek are currently in review.",
            faqDataTitle: "Data and files",
            faqDataBody: "BSA calculations stay on the device. The Mini Program saves formula, regimen, and display preferences but not the inputs from a calculation. ShutterMap can sync locations and supported settings through the user's private iCloud; photos export as copies by default, and video metadata is updated without transcoding picture or audio. OpenLoupe, OpenBLT2, OpenWB, and ShutterSeek all process images and originals locally offline on your device.",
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
            bsaHeroAlt: "Overview of the BSA WeChat Mini Program",
            learnBsa: "View BSA",
            openMiniProgram: "Show WeChat code",
            closeMiniProgramCode: "Close WeChat code",
            miniProgramCodeAlt: "WeChat Mini Program code for 体表面积BSA",
            miniProgramScan: "Scan with WeChat, or press and hold the code in WeChat.",
            bsaAccessTitle: "Open the BSA Mini Program",
            bsaAccessBody: "Scan the code with WeChat or search for the name below under Mini Programs.",
            miniProgramSearchLabel: "Search in WeChat: ",
            copyMiniProgramName: "Copy name",
            miniProgramNameCopied: "Copied \"体表面积BSA\". Open WeChat and paste it into Search.",
            miniProgramNameCopyFailed: "Automatic copy was unavailable. Copy \"体表面积BSA\" manually.",
            openBLT2Status: "Apache-2.0 Open Source · macOS",
            openBLT2Title: "OpenBLT2",
            openBLT2DisplayName: "In Vivo Bioluminescence Viewer",
            openBLT2HeroHeadline: "View bioluminescence overlays, unified scales, and ROI stats on Mac",
            openBLT2Summary: "A native macOS viewer for small-animal bioluminescence imaging. Open BLT2 sets and 16-bit single-channel TIFFs for brightfield overlay, unified-scale comparison grids, and quantitative ROI metrics completely offline.",
            viewOpenBLT2: "View OpenBLT2",
            openBLT2DownloadGitHub: "Download on GitHub",
            openBLT2SeeCapabilities: "Explore capabilities",
            openBLT2ViewSource: "View source code",
            openBLT2PrivacyLink: "View privacy information",
            openBLT2SupportLink: "Contact product support",
            openBLT2HeroArtLabel: "Illustration of OpenBLT2 luminescence overlay and unified color scale",
            openBLT2ArtCaption: "Overlay · Unified scale · Offline",
            openBLT2HeroFactsLabel: "OpenBLT2 highlights",
            openBLT2HeroFactNative: "Apache-2.0 Open Source · Native Swift & SwiftUI",
            openBLT2HeroFactOffline: "100% Offline · No network entitlement",
            openBLT2HeroFactResearch: "Unified-scale grids · Quantitative ROI",
            openBLT2HeroInterfaceLabel: "OpenBLT2 macOS interface showing brightfield and luminescence overlay",
            openBLT2MacScreenshotAlt: "OpenBLT2 showing a simulated sample with brightfield, luminescence, and a color scale",
            openBLT2HeroInterfaceCaption: "Real-time brightfield and 16-bit luminescence overlay, color-bar scaling, and ellipse/rectangle ROI statistics.",
            openBLT2CapabilitiesTitle: "Native workflow for small-animal bioluminescence imaging",
            openBLT2CapabilitiesBody: "Built purely with Swift and SwiftUI to open BLT2 directories or single-channel 16-bit luminescence TIFFs offline on macOS.",
            openBLT2CapOverlayTitle: "Brightfield & luminescence overlay",
            openBLT2CapOverlayBody: "Automatically pairs brightfield and signal layers with overlay, luminescence, transparent, and brightfield modes plus customizable colormaps.",
            openBLT2CapScaleTitle: "Unified-scale comparison grids",
            openBLT2CapScaleBody: "Share a single linear or Log10 color-bar range across multiple samples in a side-by-side grid to keep group comparisons consistent.",
            openBLT2CapRoiTitle: "Quantitative ROI measurement",
            openBLT2CapRoiBody: "Draw ellipse or rectangle ROIs to compute total counts, thresholded sums, mean, peak, and pixel area with one-click table copy.",
            openBLT2CapExportTitle: "Interactive crop & publication export",
            openBLT2CapExportBody: "Press ⇧⌘K to drag edges and corners on the uncropped image or enter exact pixel insets; all samples crop proportionally for batch 300 DPI PNG, lossless LZW TIFF, raw uncropped 16-bit TIFF, and UTF-8 CSV/TSV export without altering originals.",
            openBLT2GridEyebrow: "Multi-sample comparison",
            openBLT2GridTitle: "Compare cohorts under one shared scale",
            openBLT2GridBody: "Select multiple samples to lock a unified linear or Log10 range across the grid, with clear alerts whenever exposure durations differ.",
            openBLT2GridPointOne: "Includes BLT Rainbow, IVIS, Inferno, Magma, Viridis, and grayscale colormaps",
            openBLT2GridPointTwo: "Drag to reorder samples in the sidebar—grids and batch exports follow automatically",
            openBLT2GridPointThree: "Export calibrated color bars and labels with live English/Chinese switching and undo/redo",
            openBLT2GridNote: "Original 16-bit count arrays remain strictly read-only; both rendering and ROI measurements read the raw signal values.",
            openBLT2GridScreenshotAlt: "OpenBLT2 displaying nine simulated samples with a shared color scale",
            openBLT2GridScreenshotCaption: "Compare multiple cohorts side by side under a single calibrated scale.",
            openBLT2TrustTitle: "Local privacy and open-source distribution",
            openBLT2TrustBody: "OpenBLT2 is built for research and educational image review inside the macOS App Sandbox with zero network access.",
            openBLT2TrustOfflineTitle: "100% offline & sandboxed",
            openBLT2TrustOfflineBody: "Runs inside macOS App Sandbox with no network entitlement. Decoding, rendering, ROI statistics, and exports stay on device.",
            openBLT2TrustOpenSourceTitle: "Apache-2.0 license",
            openBLT2TrustOpenSourceBody: "The Apache-2.0 source code and free universal Mac disk image are available on GitHub.",
            openBLT2TrustReadonlyTitle: "Read-only source protection",
            openBLT2TrustReadonlyBody: "Reads only user-selected files and folders, writing all exported figures as separate copies so raw captures stay intact.",
            openBLT2TrustScopeTitle: "Research & educational use",
            openBLT2TrustScopeBody: "OpenBLT2 is designed for life-science research and teaching image review only; it is not a medical device.",
            openBLT2AvailabilityTitle: "Download & requirements",
            openBLT2AvailabilityBody: "OpenBLT2 requires macOS 14 or later on Apple silicon or Intel Macs. The free open-source GitHub build unlocks all features with no in-app purchases, Developer ID signature, or notarization—verify the checksum on the release page. An Apple-signed Mac App Store build (3-day free trial and one-time lifetime unlock, no subscription) is currently in review.",
            openWBStatus: "Apache-2.0 Open Source · macOS",
            openWBTitle: "OpenWB",
            openWBDisplayName: "Western Blot Exposure Workbench",
            openWBHeroHeadline: "Native, non-destructive Western Blot workbench for Mac",
            openWBSummary: "A native Mac workspace for Western blot images. Open FCZ, SCN, MSCN, 1SC, and 16-bit TIFF/PNG files, adjust adaptive global levels, rotate freely 360°, label lanes, and align markers without local brushes.",
            viewOpenWB: "View OpenWB",
            openWBDownloadGitHub: "Download on GitHub",
            openWBSeeFormats: "View supported formats",
            openWBViewSource: "View source code",
            openWBPrivacyLink: "View privacy information",
            openWBSupportLink: "Contact product support",
            openWBHeroArtLabel: "Illustration of OpenWB Western Blot bands and non-destructive levels",
            openWBArtCaption: "16-bit exposures · Global levels · Offline",
            openWBHeroFactsLabel: "OpenWB highlights",
            openWBHeroFactIntegrity: "Global levels only · No local dodge or burn",
            openWBHeroFactOffline: "100% Offline · Immutable raw pixels",
            openWBHeroFactLicense: "Apache-2.0 license · Free on GitHub",
            openWBHeroInterfaceLabel: "OpenWB macOS interface showing 16-bit non-destructive levels",
            openWBMacScreenshotAlt: "OpenWB on macOS showing a 128-bin logarithmic histogram, global level sliders, and a Western Blot exposure",
            openWBHeroInterfaceCaption: "Adaptive 128-bin log histogram, 16-bit global non-destructive levels, and 360° free rotation while keeping original sensor values untouched.",
            openWBFormatsTitle: "Direct instrument exposure reading with global-only adjustments",
            openWBFormatsBody: "Rebuilt in pure Swift and SwiftUI to read native Western Blot instrument files and 16-bit grayscale images while keeping sensor pixels strictly immutable—with all local dodge and burn brushes removed.",
            openWBFormatInstrumentTitle: "Native instrument formats",
            openWBFormatInstrumentBody: "Open FluorChem E (.fcz), Bio-Rad Image Lab (.scn / .mscn), and Quantity One (.1sc) files locally. Support for .clx is experimental.",
            openWBFormatRasterTitle: "8/16-bit rasters & ZIP bundles",
            openWBFormatRasterBody: "Import multi-page TIFF, PNG, JPEG, BMP, WebP, and ZIP files with checks on image dimensions and decompressed size.",
            openWBFormatLevelsTitle: "Adaptive global levels & 360° free rotation",
            openWBFormatLevelsBody: "Distribution-adaptive sliders expand dark 16-bit signals alongside a 128-bin log histogram, global midtone, inversion, and original preview. Rotate freely via canvas drag, trackpad twist, or 0.1° nudge—90°/180° steps are lossless, and arbitrary angles resample once from raw 16-bit pixels with border-median fill.",
            openWBFormatExportTitle: "Protected multi-mode export",
            openWBFormatExportBody: "Save .openwb projects (backward-compatible with .magicwb), clean display copies, 8/16-bit grayscale TIFFs, multi-channel merges, and derived .scn/.fcz or ZIP archives while blocking overwrites of source files.",
            openWBLanesEyebrow: "Lanes & Marker",
            openWBLanesTitle: "Lane labels, Marker alignment, and clean layouts",
            openWBLanesBody: "Annotate lane indices and sample titles directly on the canvas and overlay a separate 16-bit molecular weight Marker with pan, scale, and opacity controls without touching the blot pixels.",
            openWBLanesPointOne: "Interactive canvas labels synced live with the inspector lane table",
            openWBLanesPointTwo: "Drag or arrow-key nudge Marker alignment down to the pixel",
            openWBLanesPointThree: "Toggle lane labels and Marker overlays independently when exporting",
            openWBLanesNote: "All display settings, lane labels, and Marker alignment stay in a separate .openwb project file for transparent verification.",
            openWBLanesScreenshotAlt: "OpenWB workspace showing lane labels, aligned molecular weight Marker, and editable lane table",
            openWBLanesScreenshotCaption: "Lane labels and 16-bit Marker overlays stay non-destructive and can be toggled at any time.",
            openWBTrustTitle: "Data integrity and local security boundaries",
            openWBTrustBody: "Levels apply to the entire displayed image. Annotations are saved separately from the original exposure.",
            openWBTrustIntegrityTitle: "No local brushes · Immutable pixels",
            openWBTrustIntegrityBody: "All local dodge and burn tools have been removed. Adjustments apply strictly to a global display lookup table, and derived exports carry provenance tags.",
            openWBTrustOfflineTitle: "100% offline & sandboxed",
            openWBTrustOfflineBody: "Runs inside macOS App Sandbox with zero network entitlement. All decoding, rendering, and exporting happen locally with no ads or analytics.",
            openWBTrustOpenSourceTitle: "Apache-2.0 license",
            openWBTrustOpenSourceBody: "The Apache-2.0 source code and free universal Mac disk image are available on GitHub.",
            openWBTrustScopeTitle: "Research & educational use",
            openWBTrustScopeBody: "OpenWB is intended solely for biomedical research and educational Western Blot review; it is not a medical device.",
            openWBAvailabilityTitle: "Download & requirements",
            openWBAvailabilityBody: "OpenWB requires macOS 14 or later on Apple silicon or Intel Macs. The free open-source GitHub build unlocks all features with no in-app purchases, Developer ID signature, or notarization—verify the checksum on the release page. An Apple-signed Mac App Store build (72-hour free trial and one-time lifetime unlock, no subscription) is currently in review.",
            shutterSeekStatus: "Apache-2.0 Open Source · macOS (App Store In Review)",
            shutterSeekTitle: "ShutterSeek",
            shutterSeekDisplayName: "Visual RAW Reverse Lookup",
            shutterSeekHeroHeadline: "Match client selects and screenshots back to camera RAW originals",
            shutterSeekSummary: "A native macOS reverse-lookup tool for photographers. Match retouched exports, compressed chat selects, or screenshots back to camera RAW or original files by visual content, review side by side with synchronized zoom, and export copies safely offline.",
            viewShutterSeek: "View ShutterSeek",
            shutterSeekDownloadGitHub: "Download on GitHub",
            shutterSeekViewSource: "View source code",
            shutterSeekSeeWorkflow: "Explore workflow",
            shutterSeekSupportPageLink: "Support",
            shutterSeekPrivacyLink: "Privacy Policy",
            shutterSeekSupportLink: "Contact product support",
            shutterSeekHeroFactsLabel: "ShutterSeek highlights",
            shutterSeekHeroFactVisual: "Matches by visual content · Filenames can differ",
            shutterSeekHeroFactOffline: "100% offline · macOS App Sandbox",
            shutterSeekHeroFactReadonly: "Copies only · Originals untouched",
            shutterSeekHeroInterfaceLabel: "ShutterSeek on Mac comparing a client proof side by side with its candidate RAW original",
            shutterSeekReviewScreenshotAlt: "ShutterSeek on macOS showing side-by-side comparison of a proof image and candidate RAW file with ranked thumbnails below",
            shutterSeekHeroInterfaceCaption: "Track review progress in the sidebar, compare each proof side by side with its candidate original, and inspect the top six ranked candidates below.",
            shutterSeekWorkflowTitle: "From client select to camera original in four steps",
            shutterSeekWorkflowBody: "No original filenames required—search, inspect, and export safely by visual content on your Mac.",
            shutterSeekStepOneTitle: "Choose proofs & originals",
            shutterSeekStepOneBody: "Drop client selects, edited exports, or screenshots under Images, then choose your camera RAW or originals folder.",
            shutterSeekStepTwoTitle: "Match by visual content",
            shutterSeekStepTwoBody: "Extracts global luminance and local texture features offline, skips screenshot margins automatically, or lets you frame the photo manually.",
            shutterSeekStepThreeTitle: "Inspect side by side",
            shutterSeekStepThreeBody: "Compare proofs and candidates side by side with 2.4× synchronized zoom for burst shots, then confirm individually or in batches.",
            shutterSeekStepFourTitle: "Preview & export copies",
            shutterSeekStepFourBody: "Pick destination and naming rules, preview every output filename, and write copies exclusively without modifying source files.",
            shutterSeekCapabilitiesTitle: "Built for real client selects, retouches, and bursts",
            shutterSeekCapabilitiesBody: "Multi-scale visual matching and strict human-confirmation guardrails handle compression, color grading, framed screenshots, and near-duplicate bursts.",
            shutterSeekCapFormatsTitle: "28 camera RAW formats & standard images",
            shutterSeekCapFormatsBody: "Supports CR2, CR3, ARW, NEF, RAF, ORF, RW2, DNG, and 20 more RAW extensions plus JPEG, HEIC, PNG, TIFF, and WebP. RAW-only mode is on by default and can be toggled off to match JPEG or HEIC originals.",
            shutterSeekCapFramingTitle: "Handles compression, crops & framed screenshots",
            shutterSeekCapFramingBody: "Combines coarse luminance and local texture similarity while detecting the photo region inside bordered screenshots; press ⇧⌘K anytime to draw a manual crop and re-match.",
            shutterSeekCapReviewTitle: "2.4× synchronized zoom & status filters",
            shutterSeekCapReviewBody: "Filter by All, Pending, Confirmed, or Skipped in the sidebar, browse the top 6 candidates with 0–100 scores, press ⌘0 for synchronized 2.4× zoom and panning across bursts, and undo or redo any review step.",
            shutterSeekCapGuardTitle: "Conservative batch-confirmation rules",
            shutterSeekCapGuardBody: "Batch confirmation unlocks only for high-confidence full-frame matches with a clear lead over the runner-up; single candidates and crop-only matches require individual review, and self-matching is blocked.",
            shutterSeekExportEyebrow: "Safe export",
            shutterSeekExportTitle: "Three export layouts, unified naming, copies only",
            shutterSeekExportBody: "Copy proofs beside their RAW files, copy RAW files beside their proofs, or group both into a new matched folder, naming copies after either the original RAW or the proof.",
            shutterSeekExportPointOne: "Preview every pair's destination folder and output filename before exporting",
            shutterSeekExportPointTwo: "Verifies file fingerprints before copying and halts if a file changed or went offline",
            shutterSeekExportPointThree: "Also supports copying confirmed originals alone, auto-numbering collisions without overwriting",
            shutterSeekExportNote: "Uses exclusive atomic writes with failure rollback on both APFS and exFAT drives so source files stay untouched.",
            shutterSeekExportScreenshotAlt: "ShutterSeek pair export sheet showing three export modes, naming options, and per-pair filename preview",
            shutterSeekExportScreenshotCaption: "Inspect every output filename pair before creating verified copies.",
            shutterSeekTrustTitle: "Local privacy and file safety",
            shutterSeekTrustBody: "ShutterSeek runs completely offline inside the macOS App Sandbox with no account and no network entitlement.",
            shutterSeekTrustOfflineTitle: "100% offline & sandboxed",
            shutterSeekTrustOfflineBody: "Reads only the files and folders you explicitly grant via open panels or drag-and-drop; all decoding, visual search, and copying stay on your Mac.",
            shutterSeekTrustNoCollectTitle: "No photo or metadata collection",
            shutterSeekTrustNoCollectBody: "Lancet Studio does not collect, upload, sell, or share your photos, filenames, paths, EXIF metadata, or matches, with no ads or third-party analytics.",
            shutterSeekTrustOriginalsTitle: "Read-only source protection",
            shutterSeekTrustOriginalsBody: "Creates copies exclusively at your chosen destination and never renames or overwrites originals; starting a new match or quitting clears the session.",
            shutterSeekTrustNativeTitle: "Pure native Swift & SwiftUI",
            shutterSeekTrustNativeBody: "Built directly on macOS ImageIO and Accelerate for Apple silicon and Intel Macs, matching macOS camera RAW support natively.",
            shutterSeekAvailabilityTitle: "Availability & requirements",
            shutterSeekAvailabilityBody: "ShutterSeek requires macOS 14 or later on Apple silicon or Intel Macs. A free Apache-2.0 open-source universal Mac build is available on GitHub Releases without a Developer ID signature—verify the checksum on the release page. An Apple-signed Mac App Store build (one-time purchase, ¥38 in Mainland China, no subscription) is currently in review.",
            shutterMapStatus: "iPhone / iPad / Mac · App Store & GitHub",
            shutterMapTitle: "ShutterMap",
            shutterMapDisplayName: "Photography location workflow",
            shutterMapHeroHeadline: "Add capture locations to your photos and videos",
            shutterMapSummary: "Record locations on iPhone or iPad, then match them by capture time on iPhone, iPad, or Mac. Manage tracks by date, import or export GPX, and add creator information when needed.",
            openLoupeStatus: "iPhone / iPad / Mac · App Store & GitHub",
            openLoupeTitle: "OpenLoupe",
            openLoupeDisplayName: "Whole-slide & fluorescence viewer",
            openLoupeHeroHeadline: "Fast, native whole-slide & fluorescence viewing on Mac, iPhone, and iPad",
            openLoupeSummary: "A microscopy viewer for Mac, iPhone, and iPad. Open MRXS, SVS, NDPI, OME-TIFF, and pyramidal TIFF slides on your device for research and teaching.",
            viewOpenLoupe: "View OpenLoupe",
            openLoupeDownloadGitHub: "Download for Mac on GitHub",
            openLoupeSeeFormats: "Supported formats",
            openLoupeViewSource: "View source on GitHub",
            openLoupePrivacyLink: "View privacy information",
            openLoupeSupportLink: "Contact product support",
            openLoupeHeroArtLabel: "Illustration of OpenLoupe viewing a multiplex fluorescence whole-slide image",
            openLoupeArtCaption: "Whole-Slide · Fluorescence · Offline",
            openLoupeHeroFactsLabel: "OpenLoupe product highlights",
            openLoupeHeroFactNative: "Apache-2.0 open source · Native Swift & Metal",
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
            openLoupeWorkflowEyebrow: "Brightfield & export",
            openLoupeWorkflowTitle: "Brightfield controls, fixed framing, and lossless export",
            openLoupeWorkflowBody: "Adjust brightfield brightness, contrast, gamma, and saturation with an embedded ICC profile toggle (consistent across Metal rendering and export), plus unified capture across Mac, iPhone, and iPad.",
            openLoupeWorkflowPointOne: "Cursor-anchored wheel zoom, pinch gestures, live MPP-calibrated µm/mm scale bar, and interactive minimap",
            openLoupeWorkflowPointTwo: "Unified Capture & Export panel (⌘E / C) for current view, free selection, or fixed pixel/µm physical frames",
            openLoupeWorkflowPointThree: "Lossless 1×, 2×, 4×, and 1:1 PNG/TIFF export with custom filenames, sequential folder saves, and live EN/ZH switching",
            openLoupeWorkflowNote: "The Slide Info tab brings together pixel and physical dimensions, objective magnification, compression details, and thumbnail, macro, and label images; iPhone and iPad open slides and MRXS companion folders from Files.",
            openLoupeBrightfieldScreenshotAlt: "OpenLoupe displaying a brightfield Aperio SVS slide with the Slide Info metadata and associated images inspector",
            openLoupeBrightfieldScreenshotCaption: "Inspect brightfield pathology slides alongside scanner metadata and thumbnail, macro, and label images.",
            openLoupeTrustTitle: "Offline privacy and intended use",
            openLoupeTrustBody: "OpenLoupe is built for scientific research and educational microscopy inspection, enforcing local-only execution at the system architecture level.",
            openLoupeTrustOfflineTitle: "100% offline & App Sandbox",
            openLoupeTrustOfflineBody: "Compiled with macOS App Sandbox enabled and no network entitlement. Slide reading, decoding, and GPU rendering happen solely on your Mac, with no ads or analytics.",
            openLoupeTrustOpenSourceTitle: "Apache-2.0 licensed with zero third-party deps",
            openLoupeTrustOpenSourceBody: "Released under Apache-2.0 using only Apple system frameworks and zlib. The full source code is open on GitHub to audit or build locally.",
            openLoupeTrustScopeTitle: "Research and educational use only",
            openLoupeTrustScopeBody: "OpenLoupe is designed exclusively for scientific research, teaching, and general microscopy image inspection. It is not a medical device and must not be used for clinical pathology diagnosis or medical decision-making.",
            openLoupeTrustMiraxTitle: "Opening MRXS slides in App Sandbox",
            openLoupeTrustMiraxBody: "Keep each .mrxs index file next to its same-name companion folder (containing Slidedat.ini and data files); dragging the companion folder directly into OpenLoupe opens it in one step.",
            openLoupeAvailabilityTitle: "Download and requirements",
            openLoupeAvailabilityBody: "The universal App Store build for iPhone, iPad, and Mac is Apple-signed with a 3-day full-feature free trial and one-time lifetime unlock (no subscription; see the App Store for local pricing and compatibility). A free open-source universal Mac build is also available on GitHub Releases for macOS 14+ without a Developer ID signature.",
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
            shutterMapAvailabilityTitle: "14-day full trial & open-source release",
            shutterMapAvailabilityBody: "ShutterMap is available for iPhone, iPad, and Mac. The official App Store build includes a 14-day full-feature trial followed by a one-time Full Access purchase with no subscription (requires iOS/iPadOS 18+ or macOS 15+; see the App Store listing for compatibility). The Apache-2.0 source code and a free unsigned universal Mac build are also available on GitHub Releases.",
            shutterMapDownloadGitHub: "Download for Mac on GitHub",
            shutterMapViewSource: "View source on GitHub",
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
            navBsaOpen: "Open BSA",
            navBsaCalc: "Calculator",
            navBsaRegimens: "Regimens",
            navBsaUse: "Use & data",
            navFeatures: "Features",
            navCompare: "Comparison",
            navPrivacy: "Privacy & source",
            navFormats: "Formats",
            navFluorescence: "Fluorescence",
            navViewing: "Viewing tools",
            navBoundaries: "Privacy & use",
            navLanes: "Lanes & layout",
            navIntegrity: "Data integrity",
            navWorkflow: "Workflow",
            navRecord: "Recording",
            navMatch: "Matching",
            navOriginals: "Files & data",
            navExport: "Safe export",
            shutterPrivacyTitle: "ShutterMap Privacy Policy",
            shutterSeekPrivacyTitle: "ShutterSeek Privacy Policy",
            shutterSeekSupportTitle: "ShutterSeek Support",
            liuyedaoPrivacyTitle: "柳叶刀 Privacy Policy",
            liuyedaoSupportTitle: "柳叶刀 Support",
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
            footerTagline: "Independent software studio building apps for clinical calculation, research imaging, and photography workflows.",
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
            domainBlots: "Blots",
            domainImaging: "Imaging",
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

        function detectSystemLanguage() {
            const list = Array.isArray(navigator.languages) && navigator.languages.length
                ? navigator.languages
                : [navigator.language || navigator.userLanguage || ""];
            for (let i = 0; i < list.length; i++) {
                const code = String(list[i] || "").toLowerCase();
                if (code === "zh" || code.startsWith("zh-")) return "zh";
                if (code === "en" || code.startsWith("en-")) return "en";
            }
            return list.some(Boolean) ? "en" : "zh";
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
                if (url.pathname === window.location.pathname && url.hash && !url.search) {
                    link.setAttribute("href", url.hash);
                    return;
                }
                const systemLanguage = detectSystemLanguage();
                if (currentLanguage === systemLanguage && !new URLSearchParams(window.location.search).get("lang")) {
                    url.searchParams.delete("lang");
                } else {
                    url.searchParams.set("lang", currentLanguage);
                }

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
            } else if (document.querySelector(".ls-page-header h1[data-i18n]")) {
                document.title = document.querySelector(".ls-page-header h1").textContent + " | Lancet Studio";
            } else if (body.classList.contains("ls-product-archive")) {
                document.title = textFor("productsPageTitle", "Products") + " | Lancet Studio";
            } else if (body.classList.contains("ls-not-found")) {
                document.title = textFor("notFoundTitle", "Page not found") + " | Lancet Studio";
            } else if (body.classList.contains("ls-product-page")) {
                const name = document.querySelector(".ls-product-hero h1");
                const title = name?.dataset.i18n ? name.textContent : name?.firstChild?.textContent.trim();
                if (title) document.title = title + " | Lancet Studio";
            } else if (body.matches(".tag-template, .author-template")) {
                document.title = document.querySelector("main h1").textContent.trim() + " | Lancet Studio";
            }
        }

        function applyLanguage(announce) {
            rememberDefaults(document);
            root.lang = currentLanguage === "zh" ? "zh-CN" : currentLanguage;
            root.dataset.language = currentLanguage;
            document.querySelectorAll("[data-content-language]").forEach(function (block) {
                block.hidden = block.dataset.contentLanguage !== currentLanguage;
            });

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
            const feedback = document.querySelector(".ls-final-cta a[href^='mailto:']");
            if (feedback) feedback.search = "?subject=" + encodeURIComponent("Lancet Studio " + textFor("ctaTitle"));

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

        function fragmentTarget() {
            const id = window.location.hash.slice(1);
            if (!id) return null;
            try {
                return document.getElementById(id) || document.getElementById(decodeURIComponent(id));
            } catch {
                return null;
            }
        }

        function fragmentLanguage() {
            return fragmentTarget()?.closest("[data-content-language]")?.dataset.contentLanguage || "";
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
                if (fragmentLanguage() && fragmentLanguage() !== currentLanguage) url.hash = "";
                if (currentLanguage === detectSystemLanguage()) url.searchParams.delete("lang");
                else url.searchParams.set("lang", currentLanguage);
                window.history.replaceState(null, "", url.href);
            }

            applyLanguage(true);
        }

        const initialFragmentLanguage = fragmentLanguage();
        const requestedLanguage = normaliseLanguage(new URLSearchParams(window.location.search).get("lang"));
        currentLanguage = initialFragmentLanguage || requestedLanguage || storedLanguage() || detectSystemLanguage();
        if (requestedLanguage) {
            try {
                window.localStorage.setItem(storageKey, currentLanguage);
            } catch (error) {
                // Internal page links retain the language if storage is unavailable.
            }
        }
        applyLanguage(false);
        root.classList.add("i18n-ready");
        if (initialFragmentLanguage) {
            fragmentTarget()?.scrollIntoView();
        }

        window.addEventListener("languagechange", function () {
            if (storedLanguage() || normaliseLanguage(new URLSearchParams(window.location.search).get("lang"))) return;
            const next = detectSystemLanguage();
            if (next !== currentLanguage) {
                currentLanguage = next;
                applyLanguage(true);
            }
        });

        window.addEventListener("hashchange", function () {
            const language = fragmentLanguage();
            if (language && language !== currentLanguage) {
                chooseLanguage(language, true);
                fragmentTarget()?.scrollIntoView();
            }
        });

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
            } else if (!event.shiftKey && (active === last || !focusables.includes(active))) {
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
                if (url.origin === window.location.origin && url.pathname === window.location.pathname && url.search === window.location.search && url.hash) {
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

        const links = Array.from(header.querySelectorAll(".nav a[data-i18n]"));
        const sections = links.map(link => document.getElementById(link.hash.slice(1)));
        const current = document.querySelector(".ls-product, .ls-archive") ? "products"
            : body.classList.contains("page-about") ? "about"
            : body.matches(".page-privacy, .page-shuttermap-privacy, .page-shutterseek-privacy, .page-liuyedao-privacy") ? "privacy" : "";
        let activeLink;
        let framePending = false;
        let scrolled = null;

        function updateHeader() {
            framePending = false;
            let next = links.find(link => link.dataset.i18n === current);
            if (body.classList.contains("ls-home")) {
                const line = header.getBoundingClientRect().bottom + 48;
                sections.forEach(function (section, index) {
                    if (!section) return;
                    const bounds = section.getBoundingClientRect();
                    if (bounds.top <= line && bounds.bottom > line) next = links[index];
                });
            }
            if (next !== activeLink) {
                activeLink?.removeAttribute("aria-current");
                next?.setAttribute("aria-current", next.hash ? "location" : "page");
                activeLink = next;
            }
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
        window.addEventListener("resize", scheduleHeaderUpdate, {passive: true});
        document.addEventListener("lancet:languagechange", scheduleHeaderUpdate);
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

        // Never hide content that was already painted or is being read via keyboard.
        revealItems.forEach(function (item) {
            if (item.closest(".ls-home-hero, .ls-product-hero") || item.getBoundingClientRect().top < window.innerHeight) {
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

    function initMiniProgram(language) {
        const buttons = document.querySelectorAll("[data-copy-mini-program-name]");
        if (!buttons.length) return;

        const dialog = document.getElementById("ls-bsa-dialog");
        if (typeof dialog?.showModal === "function") {
            document.querySelectorAll("[data-mini-program-code]").forEach(function (link) {
                link.setAttribute("aria-haspopup", "dialog");
                link.setAttribute("aria-controls", dialog.id);
                link.addEventListener("click", function (event) {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    dialog.querySelector("[data-mini-program-copy-status]").textContent = "";
                    dialog.showModal();
                    event.preventDefault();
                });
            });
            dialog.querySelector(".ls-mini-program-dialog__close").addEventListener("click", function () {
                dialog.close();
            });
            dialog.addEventListener("click", function (event) {
                if (event.target === dialog) dialog.close();
            });
        }

        function fallbackCopy(value, button) {
            const field = document.createElement("textarea");
            field.value = value;
            field.setAttribute("readonly", "");
            field.style.position = "fixed";
            field.style.top = "0";
            field.style.left = "0";
            field.style.fontSize = "16px";
            field.style.opacity = "0";
            (button.closest("dialog") || document.body).appendChild(field);
            field.focus({preventScroll: true});
            field.select();
            field.setSelectionRange(0, value.length);

            let copied = false;
            try {
                copied = document.execCommand("copy");
            } catch (error) {
                copied = false;
            }
            field.remove();
            button.focus({preventScroll: true});
            return copied;
        }

        buttons.forEach(function (button) {
            button.addEventListener("click", async function () {
                const value = button.dataset.copyMiniProgramName;
                const status = document.getElementById(button.getAttribute("aria-describedby"));
                if (status) status.textContent = "";
                let copied = false;

                try {
                    if (navigator.clipboard?.writeText) {
                        await navigator.clipboard.writeText(value);
                        copied = true;
                    }
                } catch (error) {
                    copied = false;
                }

                if (!copied) copied = fallbackCopy(value, button);
                if (status) {
                    status.textContent = language.text(
                        copied ? "miniProgramNameCopied" : "miniProgramNameCopyFailed",
                        copied ? "已复制“体表面积BSA”，请前往微信搜索。" : "未能自动复制，请手动复制“体表面积BSA”。"
                    );
                }
            });
        });
        document.addEventListener("lancet:languagechange", function () {
            document.querySelectorAll("[data-mini-program-copy-status]").forEach(function (status) {
                status.textContent = "";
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
            const key = heading.dataset.navI18n || heading.dataset.i18n;
            if (key) {
                link.dataset.i18n = key;
                link.dataset.i18nDefault = translations.zh[key] || heading.dataset.i18nDefault || heading.textContent.trim();
            }
            link.textContent = heading.textContent.trim();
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
            // Measure the labels independently of space reserved for scroll buttons.
            const gap = parseFloat(getComputedStyle(productNavigationScroller).columnGap) || 0;
            const needed = sectionLinks.offsetWidth + (overviewLink?.offsetWidth || 0) + gap;
            const hasOverflow = needed > productNavigationScroller.clientWidth + 1;
            productNavigationShell.classList.toggle("has-overflow", hasOverflow);
            const maximumScroll = Math.max(0, productNavigationScroller.scrollWidth - productNavigationScroller.clientWidth);
            const canScrollPrevious = hasOverflow && productNavigationScroller.scrollLeft > 2;
            const canScrollNext = hasOverflow && productNavigationScroller.scrollLeft < maximumScroll - 2;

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
            const distance = Math.max(120, productNavigationScroller.clientWidth - 120);
            productNavigationScroller.scrollBy({
                left: direction * distance,
                behavior: reducedMotionMedia.matches ? "auto" : "smooth"
            });
        }

        function keepLinkVisible(link) {
            if (!link) return;
            const scrollerBounds = productNavigationScroller.getBoundingClientRect();
            const linkBounds = link.getBoundingClientRect();
            const edge = productNavigationShell.classList.contains("has-overflow") ? 58 : 0;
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
        productNavigationScroller.addEventListener("focusin", function (event) {
            keepLinkVisible(event.target.closest("a"));
        });
        window.addEventListener("resize", scheduleNavigationUpdate, {passive: true});
        document.addEventListener("lancet:languagechange", function () {
            updateNavigationControls();
            keepLinkVisible(activeHeading ? linkMap.get(activeHeading) : null);
        });

        navigationLinks.forEach(function (link) {
            link.addEventListener("click", function (event) {
                const target = scrollToProductTarget(link, event);
                if (target) setActiveHeading(target);
            });
        });

        if ("ResizeObserver" in window) {
            const observer = new ResizeObserver(function () {
                updateNavigationControls();
                keepLinkVisible(linkMap.get(activeHeading));
            });
            observer.observe(productNavigationScroller);
            observer.observe(sectionLinks);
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
            const bounds = productNavigation.getBoundingClientRect();
            if (overview && bounds.top > parseFloat(getComputedStyle(productNavigation).top) + 1) {
                setActiveHeading(overview);
                return;
            }
            const activationLine = bounds.bottom + 40;
            let nextHeading = overview || navigationSections[0] || sections[0];

            navigationSections.forEach(function (heading) {
                // Hero buttons link to the enclosing section, which may have a padded header.
                const section = heading.closest("section") || heading;
                if (section.getBoundingClientRect().top <= activationLine) nextHeading = heading;
            });
            // The last section may be too short to reach the sticky navigation.
            if (navigationSections.length && window.scrollY > 0 &&
                window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
                nextHeading = navigationSections[navigationSections.length - 1];
            }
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
            document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
                const mode = meta.dataset.scheme;
                meta.media = next === "system" ? "(prefers-color-scheme: " + mode + ")" : (next === mode ? "all" : "not all");
            });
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
        const selector = ".ls-product-hero__media > img, .ls-openloupe-hero-visual__mac, .ls-shuttermap-hero-visual img, .ls-shuttermap-shot img, .ls-product-shot img, .kg-image-card .kg-image";
        const images = Array.from(document.querySelectorAll(selector)).filter(function (image) {
            return !image.closest("a");
        });
        if (!images.length || typeof window.HTMLDialogElement?.prototype.showModal !== "function") return;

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
            images.forEach(function (image) {
                image.setAttribute("aria-label", image.alt + " · " + language.text("lightboxOpen"));
            });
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
            if (event.target === dialog || event.target.classList.contains("ls-lightbox__frame")) closeLightbox();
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
            image.setAttribute("aria-haspopup", "dialog");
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

    function initPromoWindows() {
        const now = Date.now();
        document.querySelectorAll("[data-promo-until]").forEach(function (element) {
            const deadline = Date.parse(element.dataset.promoUntil || "");
            if (Number.isFinite(deadline) && now >= deadline) {
                element.hidden = true;
            }
        });
    }

    // Apple's country-neutral URLs can redirect mainland visitors to Today.
    // Keep the international storefront selector for visitors outside China.
    const storeLinks = document.querySelectorAll("a[data-app-store]");
    if (storeLinks.length && Intl.DateTimeFormat().resolvedOptions().timeZone !== "Asia/Shanghai" && !/^zh-(?:Hans-)?CN$/i.test(navigator.language)) {
        storeLinks.forEach(function (link) {
            link.pathname = link.pathname.replace(/^\/cn\/app\//, "/app/");
        });
    }

    const language = initLanguage();
    initPromoWindows();
    initColorScheme(language);
    initMenu();
    initHeader();
    initReveals();
    initDeferredMedia();
    initMiniProgram(language);
    initProductPage(language);
    initLightbox(language);
}());
