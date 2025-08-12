import React from 'react';
import './style.css';

function VideoLearning() {
    const cards = [
        {
            img: "/photo1.jpg",
            title: "How to Introduce Yourself in English ?",
            buttonText: "Conversation",
            label: "Beginner",
            labelColor: " rgba(170, 254, 211, 1)",
            comments: 405,
            likes: "10,023",
            duration: "15:05"
        },
        {
            img: "/photo2.jpg",
            title: "Adjectives vs Adverbs - What’s the Difference?",
            buttonText: "Grammar",
            label: "Intermediate",
            labelColor: "rgba(254, 243, 199, 1)",
            comments: 362,
            likes: "15,592",
            duration: "26:11"
        },
        {
            img: "/photo3.jpg",
            title: "Small Talk Topics You Can Use Anywhere",
            buttonText: "Speaking",
            label: "Intermediate",
            labelColor: "rgba(254, 243, 199, 1)",
            comments: 659,
            likes: "25,245",
            duration: "10:23"
        },
        {
            img: "/photo4.jpg",
            title: "From Idea to Easy - Full Writing Process Explained",
            buttonText: "Writing",
            label: "Advanced",
            labelColor: " rgba(249, 77, 77, 1)",
            comments: 56,
            likes: "10,556",
            duration: "26:11"
        }
    ];

    return (
        <div className="video-learning-container">
            <div className="section-title">
                <h2>Video Learning</h2>
            </div>
            <div className="boxes">
                {cards.map((item, index) => (
                    <div className="box" key={index}>
                        <div className="photo">
                            <img src={item.img} alt="thumbnail" />
                            <div
                                className="badgee"
                                style={{ backgroundColor: item.labelColor }}
                            >
                                {item.label}
                            </div>
                            <div className='overlay'>
                                <div className='play-icon' >  <img src="../../../public/play.png" alt="play" /></div>
                                <div className='video-time'>
                                    <div className='time-logo'><img src="../../../public/timelogo.png" alt="" /></div>
                                    <div className='duration'><p>{item.duration}</p></div>
                                </div>
                            </div>
                        </div>
                        <div className="info">{item.title}</div>

                        <div className="btn-container">
                            <button className="card_btn">
                                <p>{item.buttonText}</p>
                            </button>
                        </div>

                        <div className="comments_and_likes">
                            <div className="comments">
                                <img src="/comment.png" alt="comment" />
                                <p>{item.comments}</p>
                            </div>
                            <div className="likes">
                                <img src="/fav.png" alt="like" />
                                <p>{item.likes.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default VideoLearning;
