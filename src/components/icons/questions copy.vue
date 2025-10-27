<script setup lang="ts">
import { ref } from 'vue'
import './style.css';

const filterclick = ref(true);

function hidefilter() {
  filterclick.value = false; 
}



const answers = [
  { id: 1, text: '馬上回，責任感驅使', score: 4},
  { id: 2, text: '看內容再決定要不要回', score: 3 },
  { id: 3, text: '已讀不回，這是我自己的時間' , score: 2},
  { id: 4, text: '直接關通知，根本不看訊息', score: 1 },
];




function selectAnswer(score: number) {
  console.log('選擇的分數:', score)
  
}







</script>

<template>
 <div class="background">
  <div class="filter" v-if="filterclick" @click="hidefilter">
    <div class="filterpic">
      <picture>
        <source media="(max-width: 768px)" srcset="./assets/filter2mob.png" />
        <img src="./assets/filter1pc.png" alt="filterpic" />
      </picture>
    </div>
  </div>
  <div class="progessbar">
    <img src="./assets/bar.png" alt="progessbar" />
  </div>  
  <div class ="question">
    <picture>
      <source media="(max-width: 768px)" srcset="./assets/q1mob.png" />
      <img src="./assets/q1.png" alt="question" class="questionpic" />
    </picture>
    <div class="questiontext">
      <div >Q1：下班後工作群組LINE訊息還跳不停，你會怎麼做？</div>
    </div>
  </div> 
  <div class="answers"> 
    <button 
      v-for="answer in answers" 
      :key="answer.id" 
      class="answerbtn"
      @click="selectAnswer(answer.score)">
      <span class="answertext">{{ answer.text }}</span>
    </button>
    
    
  </div>

 </div>
</template>

