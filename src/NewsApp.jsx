import { useState } from "react";
import "./newsApp.css";

export default function NewsApp() {
    const [newsTitle, setNewsTitle] = useState("")
    const [loading, setLoading] = useState(false);

    function getNews() {
        setLoading(true);

        fetch("https://newsdata.io/api/1/latest?apikey=pub_0ae814a5fed04f5d99711259bcf81bce")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            console.log(data)
            if (data.results && data.results.length > 0) {
                setNewsTitle(data.results[0].title);
            } else {
                setNewsTitle("No news found");
            }

            setLoading(false);
        })
        .catch(function() {
            setNewsTitle("Error fetching news");
            setLoading(false);
        });
    }
    
    return (
        <div className="container">
            <h1 className="heading">News App</h1>

            <button className="btn" onClick={getNews}>Get News</button>

            {loading ? <p className="loading">Loading...</p> : <h3 className="title">{newsTitle}</h3>}
        </div>
    );
}