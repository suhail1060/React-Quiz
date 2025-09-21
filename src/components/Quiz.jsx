import {useState, useCallback} from 'react';
import QUESTIONS from '../questions.js';
import quizCompleteImg from '../assets/quiz-logo.png';
import Question from './Question.jsx';

export default function Quiz(){
    
    const [userAnswers,setUserAnswers]=useState([]);
    const [answeredState, setAnsweredState]=useState('');
    const activeQuestionIndex=answeredState===''? userAnswers.length : userAnswers.length-1;
    
    
    const quizIsComplete=activeQuestionIndex===QUESTIONS.length;

    

    const handleSelectAnswer=useCallback(function handleSelectAnswer(selectedAnswer){
        setAnsweredState('answered');
        setUserAnswers((prevAnswers)=>{
            return [...prevAnswers, selectedAnswer]
        });

        setTimeout(()=>{
            if(selectedAnswer===QUESTIONS[activeQuestionIndex].answers[0]){
                setAnsweredState('correct');
            }
            else{
                setAnsweredState('wrong');
            }
        }, 1000);
    }, []);

    const handleSkipAnswer=useCallback(()=>handleSelectAnswer(null), [handleSelectAnswer]);

    if(quizIsComplete){
        return (
            <div id="summary">
                <img src={quizCompleteImg} alt="Trophy icon" />
                <h2>Quiz Completed!</h2>
            </div>
        );
    }
    
    

    return (
        <div id="quiz">
            <Question
                key={activeQuestionIndex}
                questionText={QUESTIONS[activeQuestionIndex].text}
                answers={QUESTIONS[activeQuestionIndex].answers}
                answeredState={answeredState}
                selectedAnswer={userAnswers[userAnswers.length-1]}
                onSelectAnswer={handleSelectAnswer}
                onSkipAnswer={handleSkipAnswer}
            />
        </div>
    );
}