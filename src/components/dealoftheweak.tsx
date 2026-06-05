import "../components/deal.css"
import "../components/dealresponsive.css"
import bombayimg from "@/assets/deal/BombayMixSaladNicoiseTomatoSoup.webp"
import waterSplash from "@/assets/templateimages/bannerbottomimg.png";
import waterSplashtop from "@/assets/templateimages/pattern-1.png";
import feedbackbgbrown from "../assets/background_images/feedback-bg-brown.webp"
export default function Deal() {
    return (
        <>
            {/* Deal Section */}
            <section className="deal-section" style={{ backgroundImage: `url(${bombayimg})` }} >
                <div className="top-pattern-layer" style={{ backgroundImage: `url(${waterSplashtop})` }} ></div>
                <div className="bottom-pattern-layer" style={{ backgroundImage: `url(${waterSplash})` }} ></div>
                <div className="auto-container">
                    <div className="content-box" style={{ backgroundImage: `url(${feedbackbgbrown})` }} >
                        <div className="box-inner">
                            {/* Sec Title */}
                            <div className="sec-title light centered">
                                <div className="title">
                                     <h2 className="text-white font-display text-3xl md:text-4xl lg:text-5xl font-bold  tracking-wide mb-6">
                                        30% Off For juice
                                    </h2>
                                    </div>
                                {/* <h2>Big Deals of the Week</h2> */}
                                 <h2 className=" text-[#F5E400] font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-white tracking-wide mb-6">
                                    Big Deals of the Week
                                 </h2>
                                <div className="text text-white">Us percipit urbanitas referrentur ea. Mei at numquam molestiae <br/> intellegam. Ansed dictas accumsan. </div>
                            </div>
                            {/* Email Form */}
                            <div className="email-form">
                                <div className="email-title">To Get New Of Our Deals</div>
                                <form method="post">
                                    <div className="form-group">
                                        <input type="email" name="email" placeholder="type your email" />
                                        <button type="submit" className="submit-btn"><span className="icon flaticon-send"></span></button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* End Deal Section */}
        </>
    )
}

// import "../components/deal.css"
// import "../components/dealresponsive.css"
// import bombayimg from "@/assets/deal/BombayMixSaladNicoiseTomatoSoup.webp"
// import waterSplash from "@/assets/templateimages/bannerbottomimg.png";
// import waterSplashtop from "@/assets/templateimages/pattern-1.png";
// import feedbackbgbrown from "../assets/background_images/feedback-bg-brown.webp"

// export default function Deal() {
//     return (
//         <>
//          {/* Deal Section */}
//             <section 
//               className="deal-section !bg-gray-900 bg-optimized" 
//               style={{ backgroundImage: `url(${bombayimg})` }}
//             >
//                 <div 
//                   className="top-pattern-layer bg-optimized" 
//                   style={{ backgroundImage: `url(${waterSplashtop})` }}
//                 ></div>
//                 <div 
//                   className="bottom-pattern-layer bg-optimized" 
//                   style={{ backgroundImage: `url(${waterSplash})` }}
//                 ></div>
//                 <div className="auto-container">
//                     <div className="content-box" style={{ backgroundImage: 'url(assets/images/resource/deal.png)' }} >
//                         <div className="box-inner bg-optimized" style={{ backgroundImage: `url(${feedbackbgbrown})` }}>
//                             {/* Sec Title */}
//                             <div className="sec-title light centered">
//                                 {/* <div className="title ">30% Off For juice</div> */}
//                                   <h2 className="text-white font-display text-3xl md:text-4xl lg:text-5xl font-bold  tracking-wide mb-6">
//                                         30% Off For juice
//                                     </h2>
//                                 {/* <h2>Big Deals of the Week</h2> */}
//                                    <h2 className=" text-[#F5E400] font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-white tracking-wide mb-6">
//                                     Big Deals of the Week
//                                  </h2>
//                                 <div className="text text-white ">Us percipit urbanitas referrentur ea. Mei at numquam molestiae <br/> intellegam. Ansed dictas accumsan. </div>
//                             </div>
//                             {/* Email Form */}
//                             <div className="email-form ">
//                                 <div className="email-title">To Get New Of Our Deals</div>
//                                 <form method="post">
//                                     <div className="form-group">
//                                         <input type="email" name="email" placeholder="type your email" />
//                                         <button type="submit" className="submit-btn "><span className="icon flaticon-send"></span></button>
//                                     </div>
//                                 </form>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//             {/* End Deal Section */}
//         </>
//     )
// }
