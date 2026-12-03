# 设备模型库 2.0

本工程用于查询水解工段的设备模型和建模资料。按设备位号可查看设备本体、基础或支架，并查阅规格、模型依据和相关图纸。各位号组的目录直接列出本体及基础文件。

## 打开方式

双击 [index.html](index.html) 打开设备查看器，按位号选择设备并查看三维模型。需要找模型文件时，可进入[设备位号目录](models/index.html)。解压设备库 ZIP 后即可独立离线使用，无需启动服务。

## 泵模型与设备台账

- [泵样模预览](models/previews/index.html)可查看批准保留的泵样模，用于比较外形和结构。
- [设备资料三表](data/ledger/index.html)可查看模型组成、安装信息和参考资料。安装数据随工程提供，实际就位由总装维护。
- [设备库 1.0](versions/1.0/index.html)可在本地工程中独立打开。离线发布时，两版各有一个 ZIP。

## 目录说明

| 目录 | 内容 |
| --- | --- |
| models/ | 按位号组存放设备本体和基础模型。 |
| viewer/ | 三维查看器和设备页面所需的数据。 |
| data/config/ | 供总装识别本版设备库的配置。 |
| data/exports/OBJ/ | 按设备位号提供的 OBJ 文件。 |
| data/exports/GLB/ | 已有的 GLB 导出。 |
| data/ledger/ | 模型组成、安装信息和参考资料。 |
| data/drawings/ | 本版随附的设备和基础图纸。 |
| models/templates/ | 卧式和立式泵模板。 |

[references/](references/README.md) 存放历史参考资料。

[早期示图与台账对照](references/schematic/index.html)可在参考资料中打开。

[共用结构定位依据](data/sources/structural-layout/README.md)可供追溯原图。

## 与总装配合

将设备库 ZIP 和总装 ZIP 解压到同一父目录，保留解压后的文件夹名称。打开总装首页后，可选择设备库 1.0 或 2.0。设备库提供设备模型，设备的实际位置、原点标高和朝向由总装的安装方案维护。
