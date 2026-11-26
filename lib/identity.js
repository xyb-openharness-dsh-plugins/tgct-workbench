/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（腱鞘巨细胞瘤/PVNS · 小腱宝 TgctPal · 罕见病 #77）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（tgct-main）。
 * `API_PREFIX` 必须为包名 slug（tgct-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'tgct-main'
export const PACKAGE_NAME = '@xyb-community/tgct-workbench'
export const API_PREFIX = 'tgct'
export const HOME_DIR = 'tgct'
export const DB_FILE = 'tgct_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7877
