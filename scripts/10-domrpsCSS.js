const score = JSON.parse(localStorage.getItem('score')) ||{
    wins: 0,
    losses: 0,
    ties: 0
  };
  console.log(JSON.parse(localStorage.getItem('score')));
function resetScore(){
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;

  //alert(`Score Reset! \n wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`);
    localStorage.setItem('score', JSON.stringify(score));

// use of DOM
updateScore();
}
 let computerMove ='';
 function scoreBoard(result){
  if(result==='You Wins')
  score.wins++;
  else if(result==='Bot Wins')
  score.losses++;
  else if(result==='Ties')
  score.ties++;
 
   localStorage.setItem('score', JSON.stringify(score));

  updateScore();
 }

 function updateScore(){
  document.querySelector('.js-score')
 .innerHTML =`wins: ${score.wins}, 
   losses: ${score.losses}, ties: ${score.ties}`;
 }

 
function playGame(){
  const randomNumber = Math.random();
    if(randomNumber >=0 && randomNumber < 1/3){
      computerMove = 'rock';
    } else if(randomNumber >= 1/3 && randomNumber < 2/3){
      computerMove = 'paper';
    } else if(randomNumber >=2/3 && randomNumber < 1){
      computerMove = 'scissors';
    }
} 


function choice(userInput){
    playGame();
    function moves(){
  document.querySelector('.js-results').innerHTML =result;
  document.querySelector('.js-moves')
  .innerHTML =`Computer move: ${computerMove}
  --Your move: ${userInput}`;}
  let result = '';
  if(userInput === 'rock'){
     if(computerMove === 'rock'){
      result = 'Ties';
    }else if(computerMove === 'paper'){
      result = 'Bot Wins';
    }else if(computerMove === 'scissors'){
      result = 'You Wins';
    }
    scoreBoard(result);
    moves();
   // alert(`Computer move: ${computerMove} \n Result: ${result}
//wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`);
  } else if(userInput === 'paper'){
   result = '';
    if(computerMove === 'rock'){
      result = 'You Wins';
    }else if(computerMove === 'paper'){
      result = 'Ties';
    }else if(computerMove === 'scissors'){
      result = 'Bot Wins';
    }
    scoreBoard(result);
    moves();
   // alert(`Computer move: ${computerMove} \n Result: ${result}
//wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`);
  } else if(userInput === 'scissors'){
   result = '';
    if(computerMove === 'rock'){
      result = 'Bot Wins';
    }else if(computerMove === 'paper'){
      result = 'You Wins';
    }else if(computerMove === 'scissors'){
      result = 'Ties';
    }
    scoreBoard(result);
    moves();
   // alert(`Computer move: ${computerMove} \n Result: ${result}
//wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`);

  }
}