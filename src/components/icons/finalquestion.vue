<script setup lang="ts">
import { ref ,onMounted,onBeforeUnmount} from 'vue'
import './style2.css';

const filterclick = ref(true);

function hidefilter() {
  filterclick.value = false; 
}


const answers = [
  { id: 1, main: 'Z世代 13~28歲',sub:' (1997~2012年出生)', score: 0},
  { id: 2, main: 'Y世代 29~44歲',sub:' (1981~1996年出生)', score: 0 },
  { id: 3, main: 'X世代 45~60歲' ,sub:' (1965~1980年出生)', score:0 },
  { id: 4, main: '嬰兒潮世代或更早 61歲以上 ',sub:'(1964年以前出生)', score: 0 },
];

const emit = defineEmits<{
  (e: 'select', score: number): void
}>()


function selectAnswer(score: number) {
  // 回傳分數給父組件
  emit('select', score)
}

const windowWidth = ref(window.innerWidth)
function updateWidth() {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', updateWidth)
})


onBeforeUnmount(() => {
  window.removeEventListener('resize', updateWidth)
})

</script>

<template>
 <div class="background">
  <div class="progessbar">
    <picture>
      <source media="(max-width: 768px)" src="https://vip.udn.com/newmedia/2025/genz_workplace_quiz/img/PAD/genz_workplace_quiz_bar_24_padmob.png" />
      <img src="https://vip.udn.com/newmedia/2025/genz_workplace_quiz/img/PC/genz_workplace_quiz_bar_24_pc.png" alt="progessbar" />
    </picture>
  </div>
  <div class ="question">
    <picture>
      <source media="(max-width: 768px)" srcset="https://vip.udn.com/newmedia/2025/genz_workplace_quiz/img/PAD/genz_workplace_quiz_pic06_02_padmob.png" />
      <img src="https://vip.udn.com/newmedia/2025/genz_workplace_quiz/img/PC/genz_workplace_quiz_pic06_02_pc.png" alt="question" class="questionpic" />
    </picture>
    <div class="questiontext">
      <div class="mainquestion">請問你的年齡層為？</div>
      <div class="subquestion">選擇後查看測驗結果</div>
    </div>
  </div> 
  <div class="answers"> 
    <button 
      v-for="answer in answers" 
      :key="answer.id" 
      class="answerbtn"
      @click="selectAnswer(answer.score)">
      <div v-if=" windowWidth>768" class ="answertext1">
        <span class="answermain">{{ answer.main }}</span>
        <span class="answersub">{{ answer.sub }}</span>
      </div>
      <div v-if=" windowWidth<=768" class ="answertext1">
        <span class="answermain">{{ answer.main }}</span><br/>
        <span class="answersub">{{ answer.sub }}</span>
      </div>
    </button>
    
    
  </div>

 </div>
</template>
<style scoped>
@import './style2.css';

</style>
