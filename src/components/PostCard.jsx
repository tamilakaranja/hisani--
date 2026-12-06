const post = {
  authorInitials: "AW",
  authorName: "Amina Wanjiru",
  time: "2h",
  place: "Nairobi",
  text: "Delivered school supplies to 40 children in Kibera today. Thank you all for the support.",
  charityInitials: "MH",
  charityName: "Mama's Hands Foundation",
  raised: 340000,
  goal: 500000,
  likes: 128,
  comments: 24,
};

function PostCard() {
  const percent = Math.round((post.raised / post.goal) * 100);

  return (
    <article>
      <div>
        <div>{post.authorInitials}</div>
        <div>
          <b>{post.authorName}</b>
          <p>
            {post.time} · {post.place}
          </p>
        </div>
      </div>

      <p>{post.text}</p>

      <div>Image goes here</div>

      <div>
        <div>{post.charityInitials}</div>
        <div>
          <b>{post.charityName}</b> <span>Verified</span>
          <div>
            <div style={{ width: `${percent}%` }} />
          </div>
          <p>
            KES {post.raised.toLocaleString()} of KES {post.goal.toLocaleString()}
          </p>
        </div>
        <button type="button">Donate</button>
      </div>

      <div>
        <button type="button">Like {post.likes}</button>
        <button type="button">Comment {post.comments}</button>
        <button type="button">Repost</button>
        <button type="button">Share</button>
      </div>
    </article>
  );
}

export default PostCard;