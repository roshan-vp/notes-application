import React, { useEffect, useState } from 'react'

export default function WelcomeMessage() {

    const [showWelcome, setShowWelcome] = useState(false);

    useEffect(() => {
        const haveSeenWelcome = localStorage.getItem('seenWelcome');

        if(!haveSeenWelcome) {
            setShowWelcome(true)
            localStorage.setItem('seenWelcome', 'true');
        }

        const timer = setTimeout(() => {
            setShowWelcome(false);
        }, 4000);

        return () => clearTimeout(timer);
    }, [])


  return (
    <div className='z-30'  >
        {showWelcome && (
            <img id='welcome' className='absolute h-1/2 w-1/2 top-1/4 left-1/4 bg-cover rounded-2xl bg-center z-10' src="https://img.freepik.com/free-vector/memphis-style-welcome-text-background-your-joyful-event_1017-50488.jpg?t=st=1764699006~exp=1764702606~hmac=af2708daafd52f887addf3270747337082ae8a582c14c9d98b46cb629f86783d&w=1480" alt="" />
        )}
    </div>
  )
}
