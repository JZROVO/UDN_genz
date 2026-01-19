<script setup lang="ts">
import { ref ,onMounted ,onBeforeUnmount }from 'vue'
import { shareURL_fb, shareURL_line, shareURL_twitter } from "./utils/share";
import './style.css';
import {
  Chart,
  registerables,
  RadialLinearScale
} from 'chart.js'
import ChartDataLabels from 'chartjs-plugin-datalabels' 
import Questions from './components/icons/questions.vue'
import finalquestion from './components/icons/finalquestion.vue';
import card from './components/icons/card.vue';

import {
  NmdAuthor,
  NmdContainer,
  NmdFooter,
  NmdHamburger,
  NmdHeader,
  NmdHeaderShare,
  NmdMenu,
  NmdMenuItem,
  NmdShare,
  NmdFullReadMore,
  NmdToTop
} from "@udn-digital-center/common-components";



const url = "https://vip.udn.com/newmedia/2025/genz_workplace_quiz/img/"





const data=[
  {
    id: 1,
    question: 'Q1：下班後工作群組LINE訊息還跳不停，你會怎麼做？',
    options: [
      { id: 1, text: '馬上回，責任感驅使', score: 1},
      { id: 2, text: '看內容再決定要不要回', score: 2 },
      { id: 3, text: '已讀不回，這是我自己的時間' , score: 3},
      { id: 4, text: '直接關通知，根本不看訊息', score: 4 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic02_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic02_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_01_pc.png',
    progressbarpad: url + 'PAD/genz_workplace_quiz_bar_01_padmob.png',
    filter: url+'PC/genz_workplace_quiz_pic02_01_pc.png',
    filterhover: url+'PC/genz_workplace_quiz_pic02_0102_pc.png',
    filtermob: url+'MOB/genz_workplace_quiz_pic02_01_mob.png',
    filtermobhover:'./assets/filter2mobhover.png',
    filterbgc:"rgba(228, 171, 41, 0.9)",
    bgc: '#FCCE42',
  },
   {
    id: 2,
    question: 'Q2：已規畫好請假出國10天，但突然遇到公司忙碌高峰期，你會？',
    options: [
      { id: 1, text: '取消休假，另作安排', score: 1},
      { id: 2, text: '請假但帶著電腦準備支援', score: 2 },
      { id: 3, text: '詢問主管後再決定是否調整' , score: 3},
      { id: 4, text: '假照請，生活安排比較重要', score: 4 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic02_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic02_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_02_pc.png',
    progressbarpad: url + 'PAD/genz_workplace_quiz_bar_02_padmob.png',
    filter: './assets/filter1pc.png',
    filtermob: './assets/filter2mob.png',
    bgc: '#FCCE42',
  },
  {
    id: 3,
    question: 'Q3：假日公司有個緊急專案需要支援，而且會給加班費或補休，你會怎麼做？',
    options: [
      { id: 1, text: '立刻答應，全力支援，完成任務最重要', score: 1},
      { id: 2, text: '其實並不想去，但礙於主管或公司的壓力，只好硬著頭皮答應', score: 2 },
      { id: 3, text: '假日我傾向安排自己的計畫，除非情況非常特殊才會答應' , score: 3},
      { id: 4, text: '假日是我的私人時間，即使再緊急也不會到公司加班', score: 4 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic02_02_pc.png',
    questionpicmob:url+'PAD/genz_workplace_quiz_pic02_02_padmob.png',
    progressbar:  url + 'PC/genz_workplace_quiz_bar_03_pc.png',
    progressbarpad: url + 'PAD/genz_workplace_quiz_bar_03_padmob.png',
    filter: './assets/filter1pc.png',
    filtermob: './assets/filter2mob.png',
    bgc: '#FCCE42',
  },
  {
    id: 4,
    question: 'Q4：你對「開放式辦公／工作空間」的感覺是？',
    options: [
      { id: 1, text: '喜歡，大家比較好交流', score: 1},
      { id: 2, text: '無感，對我的工作沒差', score: 2 },
      { id: 3, text: '不喜歡，很吵又難專注' , score: 3},
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic02_02_pc.png',
    questionpicmob:url+'PAD/genz_workplace_quiz_pic02_02_padmob.png',
    progressbar:  url + 'PC/genz_workplace_quiz_bar_04_pc.png',
    progressbarpad: url + 'PAD/genz_workplace_quiz_bar_04_padmob.png',
    filter: './assets/filter1pc.png',
    filtermob: './assets/filter2mob.png',
    bgc: '#FCCE42',
    
  },
  {
    id: 5,
    question: 'Q5：公司開始用數位工具監控工作（如螢幕截圖、滑鼠活動），你覺得？',
    options: [
      { id: 1, text: '完全反對，覺得侵犯隱私', score: 4},
      { id: 2, text: '接受部分監控，但不能太過頭', score: 3 },
      { id: 3, text: '沒什麼特別感覺' , score: 2},
      { id: 4, text: '覺得合理，只要能提升效率就好', score: 1 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic02_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic02_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_05_pc.png',
    progressbarpad: url + 'PAD/genz_workplace_quiz_bar_05_padmob.png',
    filter: './assets/filter1pc.png',
    filtermob: './assets/filter2mob.png',
    bgc: '#FCCE42',
  },
   {
    id: 6,
    question: 'Q6：當你在工作中提出想法或意見時，你感受到的心理安全程度如何？',
    options: [
      { id: 1, text: '幾乎不敢提出意見，擔心被批評或忽略', score: 1},
      { id: 2, text: '偶爾會提出想法，但仍擔心受到負面評價', score: 2 },
      { id: 3, text: '大多數情況下能安心表達，偶爾擔心反應' , score: 3},
      { id: 4, text: '完全能安心提出意見，感覺想法會被尊重與重視', score: 4 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic03_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic03_02_padmob.png',
    progressbar:  url + 'PC/genz_workplace_quiz_bar_06_pc.png',
    progressbarpad: url + 'PAD/genz_workplace_quiz_bar_06_padmob.png',
    filter: url+'PC/genz_workplace_quiz_pic03_01_pc.png',
    filterhover: url+'PC/genz_workplace_quiz_pic03_0102_pc.png',
    filtermob: url+'MOB/genz_workplace_quiz_pic03_01_mob.png',
    filtermobhover:'./assets/filter2mobhover.png',
    filterbgc:"rgba(234, 122, 176, 0.9)",
    bgc: '#EA86B6',
  },
  {
    id: 7,
    question: 'Q7：當你面臨難以承擔的工作量，感到壓力山大時，你會怎麼做？',
    options: [
      { id: 1, text: '默默承受所有壓力，獨自扛下工作', score: 1},
      { id: 2, text: '自己調整工作優先順序和時間管理，盡力完成任務', score: 2 },
      { id: 3, text: '尋求同事支持或團隊協作，分擔壓力' , score: 3},
      { id: 4, text: '直接向主管反映，要求調整工作量', score: 4 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic03_02_pc.png',
    questionpicmob:url+'PAD/genz_workplace_quiz_pic03_02_padmob.png',
    progressbar:  url + 'PC/genz_workplace_quiz_bar_07_pc.png',
    progressbarpad: url + 'PAD/genz_workplace_quiz_bar_07_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(234, 122, 176, 0.9)",
    bgc: '#EA86B6',
  }
  ,
   {
    id: 8,
    question: 'Q8：開會時主管突然當眾嚴厲批評你的工作表現，語氣讓你感到不舒服，你會怎麼做？',
    options: [
      { id: 1, text: '靜靜接受，努力在下次表現更好', score: 1},
      { id: 2, text: '尋求同事支持，讓大家一起反映問題，保護自己不被孤立', score: 2 },
      { id: 3, text: '私下找主管談，說明自己的感受與看法，希望能改善溝通方式' , score: 3},
      { id: 4, text: '當場表明這樣的批評讓你感覺被霸凌，不接受這種方式', score: 4 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic03_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic03_02_padmob.png',
    progressbar:  url + 'PC/genz_workplace_quiz_bar_08_pc.png',
    progressbarpad: url + 'PAD/genz_workplace_quiz_bar_08_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(234, 122, 176, 0.9)",
    bgc: '#EA86B6',
  },
   {
    id: 9,
    question: 'Q9：當你在工作中犯錯時，你覺得主管和團隊對錯誤的容忍與支持程度如何？',
    options: [
      { id: 1, text: '錯誤會被責備或批評，很少獲得支持', score: 1},
      { id: 2, text: '偶爾會給予建議，但仍有壓力感', score: 2 },
      { id: 3, text: '多數情況下能獲得指導與協助，錯誤不會受到過度批評' , score: 3},
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic03_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic03_02_padmob.png',
    progressbar:  url + 'PC/genz_workplace_quiz_bar_09_pc.png',
    progressbarpad: url + 'PAD/genz_workplace_quiz_bar_09_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(234, 122, 176, 0.9)",
    bgc: '#EA86B6',
  }
  ,
   {
    id: 10,
    question: 'Q10：當你在職場遇到性騷擾或不公平對待時，你會怎麼處理？',
    options: [
      { id: 1, text: '先忍下來，怕講了影響職場氣氛或升遷', score: 1},
      { id: 2, text: '直接提離職或申請轉部門', score: 2},
      { id: 3, text: '先找信任的同事或前輩討論看法' , score: 3},
      { id: 4, text: '直接透過人資或正式管道反映', score: 4 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic03_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic03_02_padmob.png',
    progressbar:  url + 'PC/genz_workplace_quiz_bar_10_pc.png',
    progressbarpad: url + 'PAD/genz_workplace_quiz_bar_10_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(234, 122, 176, 0.9)",
    bgc: '#EA86B6',
  }
  ,
   {
    id: 11,
    question: 'Q11：你偏好的上班模式是？',
    options: [
      { id: 1, text: '每天進辦公室', score: 1},
      { id: 2, text: '完全遠距，在家上班', score: 2 },
      { id: 3, text: '混合模式，一周內部分天數進公司，部分天數遠距' , score: 3},
      { id: 4, text: '彈性選擇，視個人專案或工作需求調整', score: 4 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic04_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic04_02_padmob.png',
    progressbar:  url + 'PC/genz_workplace_quiz_bar_11_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_11_padmob.png',
    filter: url+'PC/genz_workplace_quiz_pic04_01_pc.png',
    filterhover: url+'PC/genz_workplace_quiz_pic04_0102_pc.png',
    filtermob: url+'MOB/genz_workplace_quiz_pic04_01_mob.png',
    filterbgc:"rgba(110,199,86,0.9)",
    bgc: '#79D95D',
  }
  ,
   {
    id: 12,
    question: 'Q12：如果公司讓你每周有3天遠距，但薪水少5%，你會？',
    options: [
      { id: 1, text: '完全OK，自由最重要', score: 4},
      { id: 2, text: '有點掙扎，但我可能願意試', score: 3 },
      { id: 3, text: '不太願意，生活成本壓力很大' , score: 2},
      { id: 4, text: '絕對不要，我工作是為了錢', score: 1 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic04_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic04_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_12_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_12_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(110,199,86,0.9)",
    bgc: '#79D95D',
  }
  ,
   {
    id: 13,
    question: 'Q13：如果公司從下個月開始實施周休三日，且薪資不會因此減少，你的看法是什麼？',
    options: [
      { id: 1, text: '非常期待，可利用額外時間休息或發展興趣', score: 3},
      { id: 2, text: '樂於嘗試，但希望仍能維持工作與生活平衡', score: 2 },
      { id: 3, text: '擔心工作量集中在更少的工作天數，反而增加壓力' , score: 1},
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic04_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic04_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_13_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_13_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(110,199,86,0.9)",
    bgc: '#79D95D',
  }
  ,
   {
    id: 14,
    question: 'Q14：你對海外求職工作的想法是？',
    options: [
      { id: 1, text: '一生至少要去海外工作一次，拓展眼界，增加職場移動力', score: 3},
      { id: 2, text: '有機會當然很好，但不會刻意追求', score: 2 },
      { id: 3, text: '不太想出國工作，留在熟悉的地方比較自在' , score: 1},
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic04_02_pc.png',
    questionpicmob:url+'PAD/genz_workplace_quiz_pic04_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_14_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_14_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(110,199,86,0.9)",
    bgc: '#79D95D',
  }
  ,
   {
    id: 15,
    question: 'Q15：如果現在有多種工作選擇，你會偏向哪一種？',
    options: [
      { id: 1, text: '年薪穩定、升遷清楚的大企業', score: 1},
      { id: 2, text: '自由彈性、專案制但收入不固定', score: 4 },
      { id: 3, text: '一邊上班、一邊經營副業' , score: 3},
      { id: 4, text: '不想選邊站，還在觀望', score: 2 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic04_02_pc.png',
    questionpicmob:url+'PAD/genz_workplace_quiz_pic04_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_15_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_15_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(110,199,86,0.9)",
    bgc: '#79D95D',
  }
  ,
   {
    id: 16,
    question: 'Q16：你選擇一份工作的首要考量是什麼？',
    options: [
      { id: 1, text: '薪資條件符合期待', score: 1},
      { id: 2, text: '工作與個人生活有好的平衡', score: 2 },
      { id: 3, text: '有明確的發展空間與升遷機會' , score: 3},
      { id: 4, text: '能夠持續學習與成長', score: 4 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic05_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic05_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_16_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_16_padmob.png',
    filter: url+'PC/genz_workplace_quiz_pic05_01_pc.png',
    filterhover: url+'PC/genz_workplace_quiz_pic05_0102_pc.png',
    filtermob: url+'MOB/genz_workplace_quiz_pic05_01_mob.png',
    filterbgc:"rgba(227,120,93,0.9)",
    bgc: '#FF7F5F',
  },
  {
    id: 17,
    question: 'Q17：在選擇工作時，你是否會在意一家公司是否具備清楚的理念與社會責任？',
    options: [
      { id: 1, text: '非常在意，是求職的重要參考標準', score: 3},
      { id: 2, text: '有一點在意，但通常不影響選擇', score: 2 },
      { id: 3, text: '完全不在意，只看薪水和職務內容' , score: 1},
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic05_02_pc.png',
    questionpicmob:  url+'PAD/genz_workplace_quiz_pic05_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_17_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_17_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(227,120,93,0.9)",
    bgc: '#FF7F5F',
  },
  {
    id: 18,
    question: 'Q18：你會把以下哪個工作目標放在第一位？',
    options: [
      { id: 1, text: '薪水高、賺更多錢', score: 1},
      { id: 2, text: '做自己真正喜歡、享受的工作', score: 3 },
      { id: 3, text: '對社會有貢獻、有意義感的工作' , score: 4},
      { id: 4, text: '在自己的領域做到最好、發揮專業實力', score: 4 },
      { id: 5, text: '做能讓大家尊敬、仰慕的工作', score: 2 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic05_02_pc.png',
    questionpicmob:  url+'PAD/genz_workplace_quiz_pic05_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_18_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_18_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(227,120,93,0.9)",
    bgc: '#FF7F5F',
  },
  {
    id: 19,
    question: 'Q19：你心目中追求的首要「成功」定義是？',
    options: [
      { id: 1, text: '擁有高收入與財富自由', score: 1},
      { id: 2, text: '成為主管或專業領導人', score: 2 },
      { id: 3, text: '能兼顧事業與生活' , score: 3},
      { id: 4, text: '做自己有熱情或有意義的事', score: 4 },
      { id: 5, text: '產生社會影響力或幫助他人', score: 4 },
      { id: 6, text: '不照傳統定義，自己開心就好', score: 3 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic05_02_pc.png',
    questionpicmob:  url+'PAD/genz_workplace_quiz_pic05_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_19_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_19_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(227,120,93,0.9)",
    bgc: '#FF7F5F',
  },
  {
    id: 20,
    question: 'Q20：如果能完全自主安排退休時間，你希望的模式是？',
    options: [
      { id: 1, text: '越早退休越好，人生不該被工作綁死，要趁年輕去玩', score: 1},
      { id: 2, text: '持續工作到傳統退休年齡，因為工作本身就是成就感來源', score: 2 },
      { id: 3, text: '階段性退休，例如50歲後改做半職或彈性工時，慢慢轉入自由生活' , score: 3},
      { id: 4, text: '不設「退休」概念，人生就是邊工作邊生活，做到想停為止', score: 4 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic05_02_pc.png',
    questionpicmob:  url+'PAD/genz_workplace_quiz_pic05_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_20_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_20_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(227,120,93,0.9)",
    bgc: '#FF7F5F',
  },
  {
    id: 21,
    question: 'Q21：你覺得一份工作至少做多久再離職比較好？',
    options: [
      { id: 1, text: '沒有固定期限，如果不適合就離開', score: 1},
      { id: 2, text: '2~3年，累積經驗再換', score: 2 },
      { id: 3, text: '5年以上，穩定發展比較好' , score: 3},
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic06_02_pc.png',
    questionpicmob:  url+'PAD/genz_workplace_quiz_pic06_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_21_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_21_padmob.png',
    filter: url+'PC/genz_workplace_quiz_pic06_01_pc.png',
    filterhover: url+'PC/genz_workplace_quiz_pic06_0102_pc.png',
    filtermob: url+'MOB/genz_workplace_quiz_pic06_01_mob.png',
    filterbgc:"rgba(68,185,211,0.9)",
    bgc: '#6BCCE2',
  },
  {
    id: 22,
    question: 'Q22：當你對工作失望，覺得再投入也沒有回報時，你會？',
    options: [
      { id: 1, text: '嘗試溝通或提出改善建議，還想挽回狀況', score: 3},
      { id: 2, text: '立刻辭職，果斷離開並尋找更適合的舞台', score: 1 },
      { id: 3, text: '留下來但降低投入，同時默默準備找下一份工作' , score: 2},
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic06_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic06_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_22_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_22_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(68,185,211,0.9)",
    bgc: '#6BCCE2',
  },
   {
    id: 23,
    question: 'Q23：你對於自己未來的職涯方向是否清晰？',
    options: [
      { id: 1, text: '非常清楚，已有明確規畫與目標', score: 4},
      { id: 2, text: '有大致方向，但細節還在摸索', score: 3 },
      { id: 3, text: '還在探索階段，想多嘗試不同可能' , score: 2},
      { id: 4, text: '感到迷惘，不知道自己適合什麼', score: 1 },
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic06_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic06_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_23_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_23_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(68,185,211,0.9)",
    bgc: '#6BCCE2',
  },
   {
    id: 24,
    question: 'Q24：你在個人職涯規畫上，比較傾向以下哪一種方式？',
    options: [
      { id: 1, text: '長期待在同一家公司，深耕專業並累積經驗', score: 3},
      { id: 2, text: '多換工作，在不同公司驗證並提升自己的履歷價值', score: 2 },
      { id: 3, text: '斜槓不同產業，建立多元且跨領域的能力' , score: 1},
    ],
    questionpic: url + 'PC/genz_workplace_quiz_pic06_02_pc.png',
    questionpicmob: url+'PAD/genz_workplace_quiz_pic06_02_padmob.png',
    progressbar: url + 'PC/genz_workplace_quiz_bar_24_pc.png',
    progressbarpad:url + 'PAD/genz_workplace_quiz_bar_24_padmob.png',
    filter: './assets/filter2pc.png',
    filtermob: './assets/filter2mob.png',
    filterbgc:"rgba(68,185,211,0.9)",
    bgc: '#6BCCE2',
  },


]


const showcounter = ref(-1);
const answersScores = ref<number[]>([])


function handleSelect(score: number) {
  answersScores.value.push(score)  // 將分數存入陣列
  
  // 顯示下一題
  if (showcounter.value < data.length ) {
    showcounter.value += 1
  } else {
    showcounter.value = 25
    chartdatacul()
    noromalize()
    createRadarChart(Object.values(noromalizechartdata.value))
    createRadarChartmob(Object.values(noromalizechartdata.value))
    seperate()
  }
}

const chartdata = ref<number[]>([])

function chartdatacul(){
  for(let i=0;i<24;i+=5){
    const sum = answersScores.value[i]+answersScores.value[i+1]+answersScores.value[i+2]+answersScores.value[i+3]+answersScores.value[i+4]
   
    chartdata.value.push(sum)
  }
}

const noromalizechartdata = ref<number[]>([])


function noromalize(){
  const max=[19,19,18,19,13]
  for(let i=0;i<chartdata.value.length;i++){
    noromalizechartdata.value[i] = Math.round(chartdata.value[i] / max[i] * 100)
    
  }
} 


//圖表區

Chart.register(...registerables, ChartDataLabels)

const chartRef = ref<HTMLCanvasElement | null>(null)
let chartInstance: Chart | null = null

// 範例 normalizeChartData，實際可從 props 或父組件傳入
//const normalizeChartData = ref<number[]>([80, 65, 90, 75, 60])

const radarLabels = ['職場自主性', '心理安全感', '工作彈性', '職涯成長', '職涯穩定度']

function createRadarChart(data: number[]) {
  if (!chartRef.value) return

  // 若已有圖表，先銷毀
  if (chartInstance) chartInstance.destroy()

  chartInstance = new Chart(chartRef.value, {
    type: 'radar' as const,
    data: {
      labels: radarLabels,
      datasets: [
        {
          label: '你的分數',
          data,
          fill: true,
          backgroundColor: 'rgba(252, 206, 66, 0.4)',
          borderColor: '#FCCE42',
          pointBackgroundColor: '#FCCE42',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#FCCE42',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      elements: { line: { borderWidth: 3 } },
      plugins: {
        legend: { display: false },
        tooltip: { enabled: true },   
        datalabels: {
          display: false, // ← 關掉預設 datalabels
        },
      },
      scales: {
        r: {
          angleLines: { display: true },
          suggestedMin: 0,
          suggestedMax: 100,
          ticks: { 
            display: false ,
            stepSize: 25
          },
          pointLabels: {
            padding: 2,
          },
        },
      },
    },
    plugins: [
    {
      id: 'fixedLabelAbove',
      afterDraw(chart) {
          const { ctx, scales } = chart;
          if (!scales.r) return;

          const rScale = scales.r as any;
          const centerX = rScale.xCenter;
          const centerY = rScale.yCenter;
          const outerRadius = rScale.drawingArea;

          ctx.save();
          ctx.fillStyle = 'rgba(0,0,0,1)';
          ctx.font = 'bold 14px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';

          const labels = chart.data.labels || [];
          const values = chart.data.datasets[0].data as number[];
          const total = labels.length;

          // 與 pointLabels 對齊的半徑
          const labelRadius = outerRadius + (rScale.options.pointLabels?.padding || 0);

         labels.forEach((_, i) => {
          const angle = (Math.PI * 2 * i) / total - Math.PI / 2;

          if (i === 0) {
            const labelRadius = outerRadius + (rScale.options.pointLabels?.padding || 0);
            const labelX = centerX + Math.cos(angle) * labelRadius;
            const labelY = centerY + Math.sin(angle) * labelRadius+5;

            // 數字位置 → 往外推，避免與文字重疊
            const extraOffset = 16; // 可以視文字大小調整
            const valueX = labelX + Math.cos(angle) * extraOffset;
            const valueY = labelY + Math.sin(angle) * extraOffset;

            ctx.fillText(String(values[i]), valueX, valueY);
          } else {
            // pointLabels 文字位置
            const labelRadius = outerRadius + (rScale.options.pointLabels?.padding || 0);
            const labelX = centerX + Math.cos(angle) * labelRadius;
            const labelY = centerY + Math.sin(angle) * labelRadius - 10;

            const extraOffset = 16;

            // 🔴 新增：左右微調
            let horizontalOffset = 0;
            if (Math.cos(angle) > 0) {
              horizontalOffset = 12;   // 右邊兩個
            } else if (Math.cos(angle) < 0) {
              horizontalOffset = -12;  // 左邊兩個
            }
            let verticalOffset = 0;
            if (Math.sin(angle) > 0) {
              verticalOffset = -6; // 下方點往上
            }
            const valueX =
              labelX + Math.cos(angle) * extraOffset + horizontalOffset;
            const valueY =
              labelY + Math.sin(angle) * extraOffset + verticalOffset;

            ctx.fillText(String(values[i]), valueX, valueY);
          }
        });

        ctx.restore();
      },
    },
  ],
  })
}



//手機圖表區

Chart.register(...registerables, ChartDataLabels)

const chartRefmob = ref<HTMLCanvasElement | null>(null)
let chartInstancemob: Chart | null = null

// 範例 normalizeChartData，實際可從 props 或父組件傳入
//const normalizeChartData = ref<number[]>([100,100, 83, 100, 100])

function createRadarChartmob(data: number[]) {
  if (!chartRefmob.value) return

  // 若已有圖表，先銷毀
  if (chartInstancemob) chartInstancemob.destroy()

  chartInstancemob = new Chart(chartRefmob.value, {
    type: 'radar' as const,
    data: {
      labels: radarLabels,
      datasets: [
        {
          label: '你的分數',
          data,
          fill: true,
          backgroundColor: 'rgba(252, 206, 66, 0.6)',
          borderColor: '#FCCE42',
          pointBackgroundColor: '#FCCE42',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#FCCE42',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      elements: { line: { borderWidth: 3 } },
      plugins: {
        legend: { display: false },
        tooltip: { enabled: true },   
        datalabels: {
          display: false, // ← 關掉預設 datalabels
        },
      },
      scales: {
        r: {
          angleLines: { display: true,color: 'rgba(0, 0, 0, 0.2)',},
          suggestedMin: 0,
          suggestedMax: 100,
          ticks: { 
            display: false ,
            stepSize: 25
          },
          grid: {
            color: '#ccc',
          },
          pointLabels: {
            padding: 3,
            font: {
              size: 14,
            },
          
          },
        },
      },
    },
    plugins: [
     {
      id: 'whitePolygonBackground',
      beforeDraw(chart) {
        const { ctx, scales, data } = chart;
        const rScale = scales.r as any;
        if (!rScale) return;

        const centerX = rScale.xCenter;
        const centerY = rScale.yCenter;

        // 取得網格層數與 labels 數量
        const labelsCount = (data.labels || []).length;
        const stepCount = rScale.ticks.length;

        // 外圈半徑
        const radius = rScale.drawingArea;

        ctx.save();
        ctx.fillStyle = '#fff'; // 網格底色白色

        // 畫每層網格（從內到外）
        for (let i = 1; i <= stepCount; i++) {
          const r = (radius / stepCount) * i;
          ctx.beginPath();
          for (let j = 0; j < labelsCount; j++) {
            const angle = (Math.PI * 2 * j) / labelsCount - Math.PI / 2;
            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;
            if (j === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      }
    },
    {
      id: 'fixedLabelAbove',
        afterDraw(chart) {
          const { ctx, scales } = chart;
          if (!scales.r) return;

          const rScale = scales.r as any;
          const centerX = rScale.xCenter;
          const centerY = rScale.yCenter;
          const outerRadius = rScale.drawingArea;

          ctx.save();
          ctx.fillStyle = 'rgba(0,0,0,0.6)';
          ctx.font = 'bold 18px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';

          const labels = chart.data.labels || [];
          const values = chart.data.datasets[0].data as number[];
          const total = labels.length;

          // 與 pointLabels 對齊的半徑
          const labelRadius = outerRadius + (rScale.options.pointLabels?.padding || 0);

         labels.forEach((_, i) => {
          const angle = (Math.PI * 2 * i) / total - Math.PI / 2;

          if (i === 0) {
            const labelRadius = outerRadius + (rScale.options.pointLabels?.padding || 0);
            const labelX = centerX + Math.cos(angle) * labelRadius;
            const labelY = centerY + Math.sin(angle) * labelRadius;

            // 數字位置 → 往外推，避免與文字重疊
            const extraOffset = 16; // 可以視文字大小調整
            const valueX = labelX + Math.cos(angle) * extraOffset;
            const valueY = labelY + Math.sin(angle) * extraOffset;

            ctx.fillText(String(values[i]), valueX, valueY);
          } else {
            // pointLabels 文字位置
            const labelRadius = outerRadius + (rScale.options.pointLabels?.padding || 0);
            const labelX = centerX + Math.cos(angle) * labelRadius;
            const labelY = centerY + Math.sin(angle) * labelRadius - 10;

            const extraOffset = 16;

            // 🔴 新增：左右微調
            let horizontalOffset = 0;
            if (Math.cos(angle) > 0) {
              horizontalOffset = 18;   // 右邊兩個
            } else if (Math.cos(angle) < 0) {
              horizontalOffset = -18;  // 左邊兩個
            }

            const valueX =
              labelX + Math.cos(angle) * extraOffset + horizontalOffset;
            const valueY =
              labelY + Math.sin(angle) * extraOffset;

            ctx.fillText(String(values[i]), valueX, valueY);
          }
        });
          
        

        ctx.restore();
      },
    },
  ],
  })
}




//分類條件


function condition1(): boolean {
  // 篩出大於等於 75 的數值
  const threeconbine = noromalizechartdata.value.filter(v => v >= 75)

  // 至少三個且最大減最小 ≤ 15
  if (threeconbine.length >= 3) {
    const sorted = [...threeconbine].sort((a, b) => b - a);

    const max = sorted[0];      // 最大
    const thirdMax = sorted[2]; // 第三大
  
    if (max - thirdMax <= 10) {
      console.log("by condition1");
      return true;
    }
  }

  return false
}

const twoconbine: { index: number, value: number }[] = []

function condition2() {
  let count = 0
  twoconbine.length = 0

  noromalizechartdata.value.forEach((v, idx) => {
    if (v >= 75) {
      count++
      twoconbine.push({ index: idx, value: v })
    }
  })

  // 取得值陣列計算差距
  const values = twoconbine.map(item => item.value)

  if (count === 2 && (values.length && Math.max(...values) - Math.min(...values) <= 10)) {
    console.log("by conditon2")
    return true
  }else if(count > 2 ){
     // 依 value 排序（大→小）
    const sorted = [...twoconbine].sort((a, b) => b.value - a.value)

    // 取最高兩筆
    const topTwo = sorted.slice(0, 2)

    // 檢查差距
    if (Math.abs(topTwo[0].value - topTwo[1].value) <= 10) {

      // 依 index 由小→大 排序
      topTwo.sort((a, b) => a.index - b.index)

      // 清掉原本的 twoconbine 並放入兩筆資料
      twoconbine.length = 0
      twoconbine.push(...topTwo)

      console.log("by condition2: top 2 among many")
      return true
    }

    
  }
  return false
}

const maxIndex = ref<number | null>(null)
function condition3(): boolean {
  if (!noromalizechartdata.value.length) return false

  // 找最大值與索引
  const maxItem = noromalizechartdata.value.reduce(
    (prev, curr, idx) => (curr > prev.value ? { value: curr, index: idx } : prev),
    { value: noromalizechartdata.value[0], index: 0 }
  )

  if (maxItem.value > 75) {
    maxIndex.value = maxItem.index
    console.log("by conditon3")
    return true
  }

  maxIndex.value = null
  return false
}




//實作分類

const feature =  ref<string[]>([])

function seperate(){
  if (Math.max(...Object.values(noromalizechartdata.value))-Math.min(...Object.values(noromalizechartdata.value)) < 15 && Math.min(...Object.values(noromalizechartdata.value))>=40  )
  {
    //console.log(Math.max(...Object.values(noromalizechartdata.value))-Math.min(...Object.values(noromalizechartdata.value)))
    feature.value = ["海豚", url+"PC/genz_workplace_quiz_pic07_0112_dolphin_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0212_dolphin_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0112_dolphin_padmob.jpg"];     
  }else if(condition1()===true){
    feature.value = ["獅子", url+"PC/genz_workplace_quiz_pic07_0111_lion_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0211_lion_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0111_lion_padmob.jpg"];
  }else if(condition2()===true){
    if (twoconbine[0].index===0 && twoconbine[1].index===1){
      feature.value = ["貓", url+"PC/genz_workplace_quiz_pic07_0101_cat_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0201_cat_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0101_cat_padmob.jpg"]
    }else if(twoconbine[0].index===0 && twoconbine[1].index===2){
      feature.value = ["狐狸", url+"PC/genz_workplace_quiz_pic07_0106_fox_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0206_fox_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0106_fox_padmob.jpg"]
    }else if(twoconbine[0].index===0 && twoconbine[1].index===3){
      feature.value = ["老鷹", url+"PC/genz_workplace_quiz_pic07_0108_eagle_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0208_eagle_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0108_eagle_padmob.jpg"]
    }else if(twoconbine[0].index===0 && twoconbine[1].index===4){
      feature.value = ["大象", url+"PC/genz_workplace_quiz_pic07_0105_elephant_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0205_elephant_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0105_elephant_padmob.jpg"]
    }else if(twoconbine[0].index===1 && twoconbine[1].index===2){
      feature.value = ["章魚", url+"PC/genz_workplace_quiz_pic07_0110_octopus_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0210_octopus_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0110_octopus_padmob.jpg"]
    }else if(twoconbine[0].index===1 && twoconbine[1].index===3){
      feature.value = ["貓頭鷹", url+"PC/genz_workplace_quiz_pic07_0104_owl_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0204_owl_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0104_owl_padmob.jpg"]
    }else if(twoconbine[0].index===1 && twoconbine[1].index===4){
      feature.value = ["烏龜", url+"PC/genz_workplace_quiz_pic07_0107_turtle_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0207_turtle_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0107_turtle_padmob.jpg"]
    }else if(twoconbine[0].index===2 && twoconbine[1].index===3){
      feature.value = ["貓頭鷹", url+"PC/genz_workplace_quiz_pic07_0104_owl_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0204_owl_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0104_owl_padmob.jpg"]
    }else if(twoconbine[0].index===2 && twoconbine[1].index===4){
      feature.value = ["大象", url+"PC/genz_workplace_quiz_pic07_0105_elephant_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0205_elephant_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0105_elephant_padmob.jpg"]
    }else if(twoconbine[0].index===3 && twoconbine[1].index===4){
      feature.value = ["熊", url+"PC/genz_workplace_quiz_pic07_0109_bear_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0209_bear_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0109_bear_padmob.jpg"]
    }
  }else if(condition3()===true){
    if(maxIndex.value===0){
      feature.value = ["貓", url+"PC/genz_workplace_quiz_pic07_0101_cat_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0201_cat_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0101_cat_padmob.jpg"]
    }else if(maxIndex.value===1){
      feature.value = ["穿山甲", url+"PC/genz_workplace_quiz_pic07_0102_pangolin_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0202_pangolin_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0102_pangolin_padmob.jpg"]
    }else if(maxIndex.value===2){
      feature.value = ["變色龍", url+"PC/genz_workplace_quiz_pic07_0103_chameleon_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0203_chameleon_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0103_chameleon_padmob.jpg"]
    }else if(maxIndex.value===3){
      feature.value = ["貓頭鷹", url+"PC/genz_workplace_quiz_pic07_0104_owl_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0204_owl_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0104_owl_padmob.jpg"]
    }else if(maxIndex.value===4){
      feature.value = ["大象", url+"PC/genz_workplace_quiz_pic07_0105_elephant_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0205_elephant_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0105_elephant_padmob.jpg"]
    }

  }else{
    feature.value = ["樹懶", url+"PC/genz_workplace_quiz_pic07_0113_sloth_pc.jpg", url+"PC/genz_workplace_quiz_picdownload07_0213_sloth_pc.jpg", url+"PAD/genz_workplace_quiz_pic07_0113_sloth_padmob.jpg"]
   }

  
}


//實作下載

function downloadimg(imgurl: string, filename: string = 'image.jpg') {
  fetch(imgurl)
    .then(res => res.blob())
    .then(blob => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(blob);

      img.onload = () => {
        // 建立 canvas
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // 把圖片畫到 canvas（這一步會「去掉 EXIF」）
        ctx.drawImage(img, 0, 0);

        // 重新輸出成新的 blob
        canvas.toBlob((newBlob) => {
          if (!newBlob) return;

          const downloadUrl = URL.createObjectURL(newBlob);
          const a = document.createElement('a');
          a.href = downloadUrl;
          a.download = filename;

          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);

          URL.revokeObjectURL(downloadUrl);
        }, 'image/jpeg', 0.92); // 可依需求調整品質

        URL.revokeObjectURL(objectUrl);
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        console.error('Image load failed');
      };

      img.src = objectUrl;
    })
    .catch(err => console.error(err));
}




//實作分享
const sharebutton = ref(false)

function share(){
    sharebutton.value = true
}


//裝置判斷

const windowWidth = ref(window.innerWidth)
const device = ref()
function updateWidth() {
  windowWidth.value = window.innerWidth
  if (windowWidth.value>=1280){
    device.value="pc"
  }else if(windowWidth.value>=768){
    device.value="pad"
}
  else{
    device.value="mob"
     
  } 
}

onMounted(() => {
  window.addEventListener('resize', updateWidth)
  updateWidth()
})


onBeforeUnmount(() => {
  window.removeEventListener('resize', updateWidth)
})








</script>

<template>
 
  <nmd-menu>
    <nmd-menu-item to="https://vip.udn.com/event/newmedia_genz-workplace-values">【現象篇】拆解Z世代改寫職場的5大關鍵</nmd-menu-item>
    <nmd-menu-item to="https://vip.udn.com/event/newmedia_genz-workplace-stories">【人物故事】Z世代職場真心話</nmd-menu-item>
    <nmd-menu-item to="https://udn.com/newmedia/office/">更多數位專題</nmd-menu-item>
  </nmd-menu>

  <nmd-header custom-bg="transparent">
    <nmd-header-share
      :facebook="{
        href: shareURL_fb,
      }"
      :line="{
        href: shareURL_line,
        target: '_blank',
      }"
      :twitter="{
        href: shareURL_twitter,
      }"
      theme="dark"
      twitter-icon="x"
    ></nmd-header-share>
    <nmd-hamburger></nmd-hamburger>
  </nmd-header>




  <div class="firstpage" v-if="showcounter === -1">
    <div class="container1"> 
      <div class="title">Z世代都這樣想?</div>
      <div class="subtitle">測測看你在職場裡是哪種動物</div>
      <picture>
        <source media="(max-width: 414px)" :srcset="url+'MOB/genz_workplace_quiz_pic01_02motion_mob.gif'" />
        <source media="(max-width: 768px)" :srcset="url+'PAD/genz_workplace_quiz_pic01_02motion_pad.gif'" />
        <img :src="url+'PC/genz_workplace_quiz_pic01_02motion_pc.gif'" alt="mainpicture" class="mainpicture"/> 
      </picture>
      <div class="intro">自由、自主、彈性，是Z世代定義的職場新關鍵字。透過這份測驗，你將探索自己的工作價值觀與特質，發現自己是哪種職場動物，找到專屬的生存模式。</div>
      <button class="start-btn" id="start" @click="showcounter=0">點擊測驗</button>
    </div>
  </div>
 

  <Questions
    v-if="showcounter < data.length && showcounter >= 0"
    :questionData="data[showcounter]"
    @select="handleSelect"
  />

  <finalquestion
    v-if="showcounter === 24"
    @select="handleSelect"
  />

  
  <div class="result" v-show="showcounter === 25 && windowWidth>=1280">
    <div class="result-title">你的職場命定動物是...</div>
    <div class="result-pic">
      <img :src="feature[1]" alt="feature" class="feature-pic"/>
      <div class="chart-wrapper"  v-show = "showcounter === 25" >
        <canvas ref="chartRef" class="chart" ></canvas>
      </div>
    </div>
    <div class="buttonrow">
      <button class="download-btn" id="download" @click="downloadimg(feature[2])">儲存結果圖</button> 
      <button class="share-btn" id="share"@click="share">分享測驗</button>
      <button class="restart-btn" id="restart" @click="showcounter=-1; answersScores=[]; chartdata=[]; noromalizechartdata=[]; feature=[]; maxIndex=null; twoconbine.length=0; createRadarChart([])">再玩一次</button>
    </div>
    <div class="sharelink" v-if="sharebutton"> 
      <a :href="shareURL_fb" target="_blank" rel="noopener noreferrer">
        <img :src="url+'FB-f-Logo.png'" alt="Facebook" class="facebookicon"/>
      </a>
      <a :href="shareURL_line" target="_blank" rel="noopener noreferrer">
        <img :src="url+'line.png'" alt="Facebook" class="facebookicon"/>
      </a>
      <a :href="shareURL_twitter" target="_blank" rel="noopener noreferrer">
        <img :src="url+'xlogo.png'" alt="Facebook" class="facebookicon"/>
      </a>
       
    </div>
  </div>

 

  <div class="result" v-show="showcounter === 25 && windowWidth<1280">
      <div class="result-title">你的五大工作觀解析</div>
      <div class="chart-wrapper"  v-show="showcounter === 25" >
          <canvas ref="chartRefmob" class="chart" ></canvas>
      </div>
      <div class="result-pic">
        <img :src="feature[3]" alt="feature" class="feature-pic"/>
      </div>
      <div class="imgsavetext">長按上方圖片即可儲存<br/>分享給朋友測測看，誰跟你最合拍！</div>
      <div class="buttonrow">
        <div class="sharecontainer">
          <button class="share-btn"id="share" @click="share">分享測驗</button>        
          <div class="sharelink" v-if="sharebutton" > 
            <a :href="shareURL_fb" target="_blank" rel="noopener noreferrer">
              <img :src="url+'FB-f-Logo.png'" alt="Facebook" class="facebookicon"/>
            </a>
            <a :href="shareURL_line" target="_blank" rel="noopener noreferrer">
              <img :src="url+'line.png'" alt="Facebook" class="facebookicon"/>
            </a>
            <a :href="shareURL_twitter" target="_blank" rel="noopener noreferrer">
              <img :src="url+'xlogo.png'" alt="Facebook" class="facebookicon"/>
            </a>
          </div>  
        </div>
        <button class="restart-btn" id="restart" @click="showcounter=-1; answersScores=[]; chartdata=[]; noromalizechartdata=[]; feature=[]; maxIndex=null; twoconbine.length=0; createRadarChart([])">再玩一次</button>
      </div>
  </div>



  <card :feature=feature[0] :device=device v-if="showcounter === 25"></card>




  <NmdFullReadMore 
    title="【現象篇】從自主、彈性到工作意義 拆解Z世代改寫職場的5大關鍵"
    content="世代更替下，企業面臨吸引與留住Z世代人才的新挑戰。專題解析Z世代職場價值觀與行為，歸納5大核心特質，當高薪不再是唯一成功標準，他們真正尋找的是什麼？"
    href="https://vip.udn.com/event/newmedia_genz-workplace-values"
    :img-src="url+'MOB/genz_workplace_quiz_pic09_01_mob@2x.jpg'"
    :pad-src="url+'PAD/genz_workplace_quiz_pic09_01_pad@2x.jpg'"
    :pc-src="url+'PC/genz_workplace_quiz_pic09_01_pc@2x.jpg'"
    vertical="center"
    horizontal="start"   
    v-if="showcounter === 25"
  />
  <NmdFullReadMore 
    title="【人物故事】Z世代職場真心話：在無限選擇中，我們如何走出自己的路"
    content="透過3位Z世代工作者現身說法，描繪Z世代面對不確定時代的共同課題：在沒有標準答案的世界裡，如何定義工作、衡量成功，並走出自己的路。"
    href="https://vip.udn.com/event/newmedia_genz-workplace-stories"
    :img-src="url+'MOB/genz_workplace_quiz_pic09_02_mob@2x.jpg'"
    :pad-src="url+'PAD/genz_workplace_quiz_pic09_02_pad@2x.jpg'"
    :pc-src="url+'PC/genz_workplace_quiz_pic09_02_pc@2x.jpg'"
    vertical="center"
    horizontal="start"   
    v-if="showcounter === 25"
  />

  <div v-if="showcounter === 25" style="background: #f1f1f1">
    <nmd-container v-if="showcounter === 25" >
          <nmd-author max-width="120px">
            <template #統籌製作>蔡佩蓉</template>
            <template #視覺設計>陳志儒</template>
            <template #插畫視覺>柳佳妘</template>
            <template #工程>李靖元、周融聖</template>
            <template #監製>范凌嘉、林秀姿、董谷音、潘如瑩</template>
            <template #製作單位>聯合報新聞部</template>
            <template #上線日期>2026.01.20</template>
          </nmd-author>
    </nmd-container>
    <nmd-share v-if="showcounter === 25" style="padding-bottom: 80px"
      :facebook="{
        href: shareURL_fb,
      }"
      :line="{
        href: shareURL_line,
        target: '_blank',
      }"
      :twitter="{
        href: shareURL_twitter,
      }"
      twitter-icon="x">
    </nmd-share>
  </div>
  <nmd-to-top v-if="showcounter === 25"></nmd-to-top>
  <nmd-footer :year="2022" v-if="showcounter === 25"></nmd-footer>

</template>

<style scoped>
  :deep(.nmd-full-read-more-img) {
    width: 100%;
    object-position: bottom;

    @media (min-width: 768px) {
      object-position: center;
    }
  }

  :deep(.nmd-share-button--dark path) {
    fill: black;
  }

  :deep(.nmd-full-read-more-container){
    @media (min-width: 1024px) {
      justify-content: start;
    }
  }

  

</style>