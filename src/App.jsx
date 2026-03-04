import { useRef, useState } from "react";
import { Tweet } from "./Tweet";
import { TweetForm } from "./TweetForm";


const DEFAULT_TWEET = [
    {
      id:0,
      name: "Melvyn",
      content: "Je vais bien",
      like: 1000,
    },

    {
      id:1,
      name: "Didier",
      content: "XOCOOL",
      like: 1000,
    },

    {
      id:2 ,
      name: "Luca",
      content: "SUOPER",
      like: 1000,
    },

    {
      id:3,
      name: "Jean",
      content: "FUNNN",
      like: 1000,
    },
  ];


function App() {
  const [tweets, setTweets] = useState(DEFAULT_TWEET);

  const handleSubmit = (tweet) => {
    const newTweet = {
      id: tweets[tweets.length - 1]?.id + 1 ?? 0,
      name: tweet.name,
      content: tweet.content,
      like: 0,
    };

    addTweet(newTweet);
  };

  const addTweet = (tweet) => {
    setTweets([...tweets, tweet]);
  };

  const onDelete = (tweetId) => {
    setTweets((curr) => curr.filter((tweet) => tweet.id !== tweetId));
  };

  const onLike = (tweetId) => {
    setTweets((curr) => {
      const copyTweet = [...curr];
      const likedTweet = copyTweet.find((tweet) => tweet.id === tweetId);
      likedTweet.like += 1;
      return copyTweet;
    });
  };

  return (
    <div>
      <TweetForm onSubmit={handleSubmit} />
      <div className="tweet-container">
        {tweets.map((tweet) => {
          return (
            <Tweet
              key={tweet.id}
              id={tweet.id}
              name={tweet.name}
              content={tweet.content}
              like={tweet.like}
              onDelete={(id) => {
                onDelete(id);
              }}
              onLike={(id) => {
                onLike(id);
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;