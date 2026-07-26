import React, { useRef, useState } from 'react';
import './ImageGenerator.css';
import default_image from '../../assets/default_image.svg';

export const ImageGenerator = () => {

    const [image_url, setImage_url] = useState("/");
    let inputRef = useRef(null);

    const imageGenerator = async () => {

        if (inputRef.current.value === "") {
            return;
        }

        const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
    inputRef.current.value
)}?model=flux`;

        setImage_url(imageUrl);
    };

    return (
        <div className='ai-image-generator'>

            <div className='header'>
                Ai image <span>generator</span>
            </div>

            <div className="img-loading">
    <img
        src={image_url === "/" ? default_image : image_url}
        alt="Generated"
    />
</div>

            <div className="search-box">
                <input
                    type="text"
                    ref={inputRef}
                    className='search-input'
                    placeholder='Describe what you want to generate'
                />

                <div
                    className="generate-btn"
                    onClick={imageGenerator}
                >
                    Generate
                </div>

            </div>

        </div>
    );
};