// 後台網址設定：部署 Apps Script「網頁應用程式」後，把產生的網址（結尾是 /exec）貼在下面引號裡。
// 留空 = 示範模式（可用 S0001 測試工讀生、S0004 測試管理員，資料不會同步）。
const API='https://script.google.com/macros/s/AKfycbxMB0ps7v4psfM1NjXsrUTObSlUuJRC46fYH5e8aQf9UC9dAxk7yF1857mvzst-yXA/exec';

// 淡江大學工讀生外部打卡網址（選填，留空則使用系統預設值）
const PUNCH_IN_URL='https://sso.tku.edu.tw/csminfo/parttimer/signin-qrcode.asp?unit=%E5%8F%83%E8%80%83%E7%B5%84';
const PUNCH_OUT_URL='https://sso.tku.edu.tw/csminfo/parttimer/signout-qrcode.asp?unit=%E5%8F%83%E8%80%83%E7%B5%84';
