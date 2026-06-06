let score=JSON.parse(localStorage.getItem('score'))
   || {wins:0 , losses:0 , ties:0};

   updateScore ();

   document.querySelector('.choice1').addEventListener('click',()=>{computerMove1();});
   document.querySelector('.choice2').addEventListener('click',()=>{computerMove2();});
   document.querySelector('.choice3').addEventListener('click',()=>{computerMove3();});

   document.body.addEventListener('keydown',(event)=>{
      if(event.key === 'r'){
         computerMove1();
      } else if(event.key === 'p'){
         computerMove2();
      } else if(event.key === 's'){
         computerMove3();
      }

   });

    function updateScore (){
      document.querySelector('.js-score').innerHTML = `wins:${score.wins} , Losses:${score.losses} , Ties:${score.ties}`;
    }
    function computerMove1(){
         const randomno = Math.random();
      
      let computermove='';
      let result ='';

      if(randomno>=0 && randomno < 1/3){
         computermove='rock';
         result='Tie.';
      }else if(randomno>=1/3 && randomno < 2/3){
         computermove='paper';
         result='You lose';
      }else{
         computermove='scissors';
         result='You win';
      }

      console.log(computermove);

      if (result==='You win'){
         score.wins++;
      }else if(result==='You lose'){
         score.losses++;
      }else if(result==='Tie.'){
         score.ties++;
      }
      localStorage.setItem('score', JSON.stringify(score));

      updateScore ();
      document.querySelector('.js-result').innerHTML = result;

      document.querySelector('.js-move').innerHTML = 
         `You <img class="choice-image" src="rock-emoji.png">  <img class="choice-image" src="${computermove}-emoji.png"> Computer `;

      /*alert(`You picked rock, Computer picked  ${computermove}, ${result}
Wins:${score.wins},Losses:${score.losses},Ties:${score.ties}
      `);*/
    }

    function computerMove2(){
         randomno = Math.random();
      
      computermove='';
      result ='';

      if(randomno>=0 && randomno < 1/3){
         computermove='rock';
         result='You win';
      }else if(randomno>=1/3 && randomno < 2/3){
         computermove='paper';
         result='Tie.';
      }else{
         computermove='scissors';
         result='You lose';
      }

      console.log(computermove);

      if (result==='You win'){
         score.wins++;
      }else if(result==='You lose'){
         score.losses++;
      }else if(result==='Tie.'){
         score.ties++;
      }
      localStorage.setItem('score', JSON.stringify(score));

      updateScore ();
      document.querySelector('.js-result').innerHTML = result;

      document.querySelector('.js-move').innerHTML = 
         `You <img class="choice-image" src="paper-emoji.png">  <img class="choice-image" src="${computermove}-emoji.png"> Computer `;
      
    }

    function computerMove3(){
         randomno = Math.random();
      
      computermove='';
      result ='';

      if(randomno>=0 && randomno < 1/3){
         computermove='rock';
         result='You lose';
      }else if(randomno>=1/3 && randomno < 2/3){
         computermove='paper';
         result='You win';
      }else{
         computermove='scissors';
         result='Tie.';
      }

      console.log(computermove);

      if (result==='You win'){
         score.wins+=1;
      }else if(result==='You lose'){
         score.losses+=1;
      }else if(result==='Tie.'){
         score.ties+=1;
      }

      localStorage.setItem('score', JSON.stringify(score));

      updateScore ();

      document.querySelector('.js-result').innerHTML = result;

      document.querySelector('.js-move').innerHTML = 
         `You <img class="choice-image" src="scissors-emoji.png">  <img class="choice-image" src="${computermove}-emoji.png"> Computer `;


      /*alert(`You picked scissors, Computer picked  ${computermove}, ${result}
wins:${score.wins},Losses:${score.losses},Ties:${score.ties}`);*/
    }
    

   
    
    