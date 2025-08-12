import React from 'react'
import "./style.css"
import Accordion from 'react-bootstrap/Accordion';
import 'bootstrap/dist/css/bootstrap.min.css';
function AskedQuestion() {
    return (
        <section class="faq">
            <div className="section-titlee"><h2>Frequently Asked Question</h2></div>
            <div className='accordions'><Accordion defaultActiveKey="0" >
                <Accordion.Item eventKey="0">
                    <Accordion.Header >What is EngLang ?</Accordion.Header>
                    <Accordion.Body >
                        ENGLANG is an interactive, video-based language learning platform designed to help users improve their English skills using real-world content. Instead of traditional textbook methods, ENGLANG uses YouTube videos as learning material. Users paste a video link, watch the video, and interact with subtitles by translating unknown words.
                    </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                    <Accordion.Header >Where can I see the words I’ve learned?</Accordion.Header>
                    <Accordion.Body >
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                        eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                        minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                        aliquip ex ea commodo consequat. Duis aute irure dolor in
                        reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                        culpa qui officia deserunt mollit anim id est laborum.
                    </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                    <Accordion.Header >What is the "Word of the Day"?</Accordion.Header>
                    <Accordion.Body >
                        All the words you translate and save are available in the "All Words" section. You can view, update, or delete them anytime.
                    </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="3">
                    <Accordion.Header >What languages are supported for translation?</Accordion.Header>
                    <Accordion.Body >
                        Currently, the platform supports translations from English to Azerbaijani
                    </Accordion.Body>
                </Accordion.Item>
            </Accordion></div>
        </section>

    )
}

export default AskedQuestion