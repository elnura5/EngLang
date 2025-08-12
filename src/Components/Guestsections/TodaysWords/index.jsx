import React, { useState } from 'react';
import "./style.css";

function TodaysWords() {
    const [openIndex, setOpenIndex] = useState(null);

    const words = [
        {
            title: "Express",
            meaning: "To say or show what you think or feel",
            example: "Example: She found it hard to express her emotions."
        },
        {
            title: "Schedule",
            meaning: "A plan of activities or events with time and date",
            example: "Example: My schedule is full this week"
        },
        {
            title: "Confident",
            meaning: "Sure of yourself and your abilities",
            example: "Example: He’s confident about his presentation."
        }
    ];

  const toggleWord = (index) => {
    setOpenIndex(openIndex === index ? null : index);
};


    return (
        <div className='section_three'>
            <div className='section-title'><h2>Today’s Words</h2></div>
            <div className='view_all'>View all</div>
            <div className='words_boxes'>
                {words.map((word, index) => (
                    <div
                        key={index}
                        className={`word_box ${openIndex === index ? 'active' : ''}`}
                        onClick={() => toggleWord(index)}
                    >
                        <div className='name'>
                            <div className={`word-title ${openIndex === index ? 'blue-text' : ''}`}>
                                {word.title}
                            </div>
                            <div className={`description-wrapper ${openIndex === index ? 'open' : ''}`}>
                                <div className="description">
                                    <p className='meaning'>{word.meaning}</p>
                                    <p className='example'>{word.example}</p>
                                </div>
                            </div>
                        </div>
                        <div className='go_photo'>
                            <img
                                src="/go.png"
                                alt="arrow"
                                className={openIndex === index ? 'blue-icon' : ''}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TodaysWords;
