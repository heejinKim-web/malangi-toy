import { useState, useRef, useEffect } from 'react';

const Malangi = () => {
    const [count, setCount] = useState(0);
    const [pressed, setPressed] = useState(false);
    const [pressedface, setPressedFace] = useState(false);
    const cooldonnRef = useRef(null);
    const faceTimerRef = useRef(null);

    let faceClass;
    let conversation;
    let convClass;

    if(count >= 30){
        faceClass = "malangi_angry";
        conversation = "아니, 그만 눌러!!!!";
        convClass = "angry";
    }else if(count >= 20){
        faceClass = "malangi_annoyed";
        conversation = "왜 계속 누르는데?";
        convClass = "annoyed";
    }else if(count >= 10){
        faceClass = "malangi_surprised";
        conversation = "뭐야, 계속 누르잖아?";
        convClass = "surprised";
    }else{
        faceClass = "malangi_face";
        conversation = "헤헷ㅎㅎ";
        convClass = "";
    }

    const handlePress = () => {
        if(faceTimerRef.current) {
            clearTimeout(faceTimerRef.current);
        }

        setPressed(true);
        setPressedFace(true);
        setCount(prev => prev + 1);
    }

    const handleUp = () => {
        setPressed(false);

        faceTimerRef.current = setTimeout(() => {
            setPressedFace(false);
            faceTimerRef.current = null;
        }, 500);
    }

    useEffect(() => {
        if(count === 0) return;

        if(cooldonnRef.current){
            clearTimeout(cooldonnRef.current);
        }

        cooldonnRef.current = setTimeout(() => {
            setCount(0);
        }, 10000);

        return () => {
            if(cooldonnRef.current){
                clearTimeout(cooldonnRef.current);
            };
        };
    }, [count]);

    useEffect(() => {
        return () => {
            if(faceTimerRef.current) {
                clearTimeout(faceTimerRef.current);
            }
        };
    }, []);

    return(
        <>
        <div className={pressed ? "malangi_body pressed" : "malangi_body"} onPointerDown={handlePress} onPointerUp={handleUp} onPointerLeave={handleUp}>
            <div className="malangi_belly"></div>
            <div className="malangi_sprout"></div> 
            <div className={`${faceClass} ${pressedface ? "pressed" : ""}`}></div>
            <div className={`malangi_blush ${faceClass}`}></div>
        </div>
        <div className={`${pressedface ? "pressed_state" : convClass} malangi_state`}>
            {pressedface ? "꾸욱~" : conversation}
        </div>
        </>
    )
}

export default Malangi;