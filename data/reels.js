// 「30秒でわかるモーグル」（Instagram リール・@mogul.mic）の一覧。トップページの #reels の段に出る。
// 新しい回は、配列の最後に1行足すだけで出る（画面にはこの順で左から並ぶ）。
//   no    … 回の番号（キャプションの「#5」なら 5）。番号のない回は null にする（番号なしで出る）
//   title … 題名（キャプションの1行目）。★ 選手の名前は入れない
//   url   … リールの URL（https://www.instagram.com/reel/<ID>/ の形）。<ID> が計測 reel_open の詳細になる
//   thumb … 自前のサムネイル（縦 9:16・幅 540px・WebP か JPEG・1枚 100KB 以下目安）。assets/reels/ に置く
//           ★ Instagram の画像 URL は期限切れになるので使わない。元の動画から ffmpeg で1コマ切り出す
// 2026/10/17 作成。サムネイルは各回の完成版動画の題名が出ているコマ。
window.MIC_REELS = [
  { no:1, title:'なぜ上体は安定して見える？',             url:'https://www.instagram.com/reel/DeL4oh7JvwK/', thumb:'assets/reels/30byou-01.webp' },
  { no:2, title:'コブ1つの中で、何が起きている？',         url:'https://www.instagram.com/reel/DeRLtAlJP7T/', thumb:'assets/reels/30byou-02.webp' },
  { no:3, title:'コブの中で、板にかかる圧はどう変わる？', url:'https://www.instagram.com/reel/DeWOk4SJTKA/', thumb:'assets/reels/30byou-03.webp' },
  { no:4, title:'コブの中で、足の圧はどこにかける？',     url:'https://www.instagram.com/reel/Ded7sAIyvV6/', thumb:'assets/reels/30byou-04.webp' },
  { no:5, title:'モーグルの「ライン」って、どこを通ってる？', url:'https://www.instagram.com/reel/DejHvDqShMb/', thumb:'assets/reels/30byou-05.webp' },
  { no:6, title:'モーグルの膝の角度は何度ぐらい？', url:'https://www.instagram.com/reel/Deq4QLkS0Sb/', thumb:'assets/reels/30byou-06.webp' },
  { no:7, title:'ターンの始まりは、どっちの足のどのエッジ？', url:'https://www.instagram.com/reel/Dev93UaSmr-/', thumb:'assets/reels/30byou-07.webp' },
  { no:8, title:'谷足と外足、同じ足？', url:'https://www.instagram.com/reel/De5Q6vbyvqb/', thumb:'assets/reels/30byou-08.webp' },
  { no:9, title:'コブの裏側、谷足はどっち？', url:'https://www.instagram.com/reel/DfB9E4HMPu_/', thumb:'assets/reels/30byou-09.webp' },
  { no:10, title:'膝の角度は頂点と溝で変わる？', url:'https://www.instagram.com/reel/DfMuAnMsnWg/', thumb:'assets/reels/30byou-10.webp' },
  { no:11, title:'1本目と2本目を重ねると？', url:'https://www.instagram.com/reel/DfgwYnyyQos/', thumb:'assets/reels/30byou-11.webp' },
  { no:12, title:'切り替えは"点"じゃない？', url:'https://www.instagram.com/reel/Dfl7vjTymQw/', thumb:'assets/reels/30byou-12.webp' },
  { no:13, title:'コブの中で、体はどう動いている？', url:'https://www.instagram.com/reel/DfrIm1BS53R/', thumb:'assets/reels/30byou-13.webp' },
  { no:14, title:'重心は、板の線を越える？', url:'https://www.instagram.com/reel/Df1eMsnyE58/', thumb:'assets/reels/30byou-14.webp' },
  { no:15, title:'横から見ると、重心はどう動く？', url:'https://www.instagram.com/reel/Df4ImZjK4E1/', thumb:'assets/reels/30byou-15.webp' },
  { no:16, title:'モーグルの点数は、どう決まる？', url:'https://www.instagram.com/reel/Df9MnopqfQI/', thumb:'assets/reels/30byou-16.webp' },
  { no:17, title:'ターン60点、ジャッジはどこを見る？', url:'https://www.instagram.com/reel/DgKEl1RyR0A/', thumb:'assets/reels/30byou-17.webp' },
  { no:18, title:'エア20点、ジャッジはどこを見る？', url:'https://www.instagram.com/reel/DgcA8S8ICUM/', thumb:'assets/reels/30byou-18.webp' },
  { no:19, title:'目線は、何コブ先を見る？', url:'https://www.instagram.com/reel/DguJMway7RS/', thumb:'assets/reels/30byou-19.webp' },
  { no:20, title:'ストックは、手首で前に出す？', url:'https://www.instagram.com/reel/Dg7LubnSVlK/', thumb:'assets/reels/30byou-20.webp' },
  { no:21, title:'足元・股関節・胸の通り道を線で見ると？', url:'https://www.instagram.com/reel/DhAKwVqSLYE/', thumb:'assets/reels/30byou-21.webp' },
  { no:22, title:'脚は、どこまでのばす？', url:'https://www.instagram.com/reel/Dhcat1dqN3s/', thumb:'assets/reels/30byou-22.webp' }
];
