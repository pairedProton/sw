import React from "react";
import bg from "./assets/video/bg.mp4";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import card from './assets/images/card.png'
import card2 from './assets/images/card2.png'
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger)


const App = () => {


  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero',
        start: 'top 45%',
        end: 'top -120%',
        scrub: 5,
        pin: true,
        
      }
    })

    tl.to('.heroText span', {

      opacity: 1,
      stagger: .1,
      duration: 1,
      ease: "none"
    });

    tl.to('.heroText', {
      y: "-50vh",
      scale: 0.75,


      duration: 1,
      ease: 'none'
    })

    const t2 = gsap.timeline({
      scrollTrigger: {
        trigger: '.zText',
        start: 'top bottom',
        end: 'top -550%',
        scrub: 5,
        pin: true,
        

      }
    })

    t2.fromTo('.zText', {
      scale: 0.75,
      duration: .5,
      ease: 'none',
    }, {
      scale: 1,
      duration: .5,
      y: '-55vh'
    }
    )

    t2.to('.zText', {
      scale: 0.65,
      y: "-92vh",
      duration: 1,
      ease: 'none',
    })

    t2.to('.zText', {
     scale: 0.65,
      y: "-92vh",
      duration: 1,
      ease: 'none',

    })




    const t3 = gsap.timeline({
      scrollTrigger: {
        trigger: '.cardSec',
        start: 'top center',
        end: 'top -400%',
        scrub: 5,
        pin: true,
        
      }
    })


    t3.fromTo('.card1', {
      // y:"50vh",
      // x:"50vw",
      transform: 'translate(-450px,300px) rotate(-10deg)',
      ease: 'power1.in',
      duration: 1

    }, {
      transform: 'translate(180px,-40px) rotate(-10deg)',
    }, 'a')

    t3.fromTo('.card2', {
      // y:"50vh",
      // x:"50vw",
      transform: 'translate(-500px,250px) rotate(-10deg)',
      ease: 'power1.in',
      duration: 1

    }, {
      transform: 'translate(-190px,30px) rotate(-10deg)',
    }, 'a')

    t3.to('.card1', {

      transform: 'translate3d(46.105px, -12.8102px, 0px) rotate(-90deg)',
      ease: 'power1.in',
      duration: 1

    }, 'b')

    t3.to('.card2', {
      transform: "translate(-112px, -8px) rotate(90deg)",

      ease: 'power1.in',
      duration: 1

    }, 'b')


    t3.to('.card1', {
      // y:"50vh",
      // x:"50vw",
      transform: 'translate3d(46.105px, -12.8102px, 0px) rotate(-90.6349deg) rotate3d(1, 0, 0, 180deg)',
      ease: 'power1.in',
      duration: 1,

    }, 'c')


    t3.to('.card2', {
      // y:"50vh",
      // x:"50vw",
      transform: "translate(-112px, -29px) rotate(90deg) rotate3d(1, 0, 0,180deg)",
      ease: 'power1.in',
      duration: 1

    }, 'c')


    t3.to('.labelTitle', {
      y: 0, // or translateY(0)
      duration: 1,
      ease: 'power1.in'
    }, 'c');

    t3.to('.labelDesc h4', {
      x: 0, // or translateX(0)
      duration: 1,
      ease: 'power1.in'
    }, 'c');

    t3.to('.labelDesc div', {
      width: '100%',
      duration: 1,
      ease: 'power1.in'
    }, 'c');

    t3.to('.card1', {
      // y:"50vh",
      // x:"50vw",
      transform: 'translate3d(46.105px, -12.8102px, 0px) rotate(-90.6349deg) rotate3d(1, 0, 0, 180deg)',
      ease: 'power1.in',
      duration: 1,
      

    }, )


  });

  const text = "Experience Effortless Banking at Your Fingertips";

  return (
    <main className="w-full h-full flex flex-col justify-center items-center gap-4 relative">
      <div className="bgVideo w-full h-screen fixed top-0 left-0 overflow-hidden -z-1">
        <video
          className="w-full h-full object-cover scale-170 origin-top object-top"
          src={bg}
          autoPlay
          muted
          loop
        ></video>
      </div>
      <section className="empty w-full h-screen "></section>
      <section className="hero w-full h-[200vh] flex justify-center text-5xl  font-bold text-white ">
        <h1 className="heroText font-[heroFont] tracking-wide">
          {text.split("").map((char, i) => (
            <span className="opacity-30" key={i}>{char}</span>
          ))}
        </h1>
      </section>
      <section className="zrika relative z-11 w-full h-[700vh] flex flex-col gap-4 justify-start items-center text-5xl font-bold text-white">
        <div className="zText  flex w-[60%] flex-col justify-center items-center gap-4" >
          <h2  >Step into the future with <span className="text-cyan-400 font-[inter]" >ZRIKA</span></h2>
          <p className="text-lg opacity-50 text-center font-medium font-[urbanist] tracking-wider" >We bridge the gap between your financial goals and innovative tools, delivering smart solutions for a seamless banking experience.</p>
        </div>

        <section className="cardSec mt-[150vh]  w-full h-auto flex justify-center relative  p-6 relative">
          <img className=" card1 relative z-1 w-[20rem] h-auto object-center object-cover  " src={card} alt="" />
          <img className=" card2 relative z-0 w-[20rem] h-auto object-center object-cover  " src={card2} alt="" />


          <div className=" absolute left-[22%] -top-4 z-11 label flex flex-col gap-2 w-[20%] text-white overflow-hidden">
            <div className="labelTitle -translate-y-15 text-white opacity-50 text-xs font-normal opacity-50 font-[urbanist]">just toggle</div>
            <div className="labelDesc flex gap-2 items-center">
              <h4 className="text-lg font-semibold text-nowrap -translate-x-25 font-[inter]" >UPI Switch</h4>
              <div className="w-0 h-px bg-white" ></div>
            </div>

          </div>

          <div className="labelTitleCon absolute left-[22%] bottom-4 z-11 label flex flex-col gap-2 w-[18%] text-white overflow-hidden">
            

              <div className="labelTitle text-white opacity-50 text-xs font-normal -translate-y-15 opacity-50 font-[urbanist] ">access with</div>
            
            <div className="labelDesc flex gap-2 items-center overflow-hidden ">
              <h4 className="text-lg font-semibold text-nowrap -translate-x-25 font-[inter] font-light" >Fingerprint</h4>
              <div className="w-0  h-px bg-white" ></div>
            </div>

          </div>

          <div className=" absolute left-[52%] top-[28%] z-11 label flex flex-col gap-2 w-[18%] text-white overflow-hidden ">
            <div className="labelTitle text-white opacity-50 text-xs font-normal self-end -translate-y-15 opacity-50 font-[urbanist] ">NO MORE</div>
            <div className="labelDesc flex gap-2 items-center flex-row-reverse">
              <h4 className="text-lg font-semibold text-nowrap text-end uppercase translate-x-30 font-[inter] " >Cable Just<br />Charge & Go</h4>
              <div className="w-0 h-px bg-white" ></div>
            </div>

          </div>

        </section>

      </section>
      <section className="empty w-full h-screen "></section>

    </main>
  );
};

export default App;
