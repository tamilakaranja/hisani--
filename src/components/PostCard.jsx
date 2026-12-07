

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

function PostCard({ post }) {
 const percent = post.goal ? Math.round((post.raised / post.goal) * 100) : 0;

  return (
       <article className="mt-5 rounded-3xl border border-[#C4DACE] bg-white p-6 dark:border-[#1B2840] dark:bg-[#0b1325]">
      <div className="flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b1325] font-bold text-white dark:bg-[#a9cdbe] dark:text-[#0b1325]">
          {post.authorInitials}
        </div>
        <div>
          <b className="text-[#0b1325] dark:text-[#E9F1EC]">{post.authorName}</b>
          <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
            {post.time} · {post.place}
          </p>
        </div>
      </div>

      <p className="mt-4 text-[17px] text-[#0b1325] dark:text-[#E9F1EC]">{post.text}</p>

           <div className="mt-4 flex h-[260px] items-center justify-center rounded-2xl bg-[#D3E5DC] text-[#3E4B5C] dark:bg-[#16233B] dark:text-[#9FB5AB]">
      
      </div>

      <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#C4DACE] p-3.5 dark:border-[#1B2840]">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] font-bold text-[#0b1325]">
          {post.charityInitials}
        </div>

        <div className="flex-1">
          <b className="text-[#0b1325] dark:text-[#E9F1EC]">{post.charityName}</b>{" "}
          <span className="rounded-full bg-[#f2b53a] px-2.5 py-0.5 text-xs font-bold text-[#0b1325]">
            Verified
          </span>

          <div className="mb-1.5 mt-2.5 h-2 rounded-full bg-[#D3E5DC] dark:bg-[#16233B]">
            <div
              className="h-full rounded-full bg-[#f2b53a]"
              style={{ width: `${percent}%` }}
            />
          </div>

          <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
            KES {post.raised.toLocaleString()} of KES {post.goal.toLocaleString()}
          </p>
        </div>

        <button
          type="button"
          className="rounded-full bg-[#f2b53a] px-5 py-3 font-bold text-[#0b1325] hover:opacity-90"
        >
          Donate
        </button>
      </div>

         <div className="mt-2 flex gap-6">
        <button
          type="button"
          className="py-2 text-[#3E4B5C] hover:text-[#0b1325] dark:text-[#9FB5AB] dark:hover:text-[#E9F1EC]"
        >
          Like {post.likes}
        </button>
        <button
          type="button"
          className="py-2 text-[#3E4B5C] hover:text-[#0b1325] dark:text-[#9FB5AB] dark:hover:text-[#E9F1EC]"
        >
          Comment {post.comments}
        </button>
        <button
          type="button"
          className="py-2 text-[#3E4B5C] hover:text-[#0b1325] dark:text-[#9FB5AB] dark:hover:text-[#E9F1EC]"
        >
          Repost
        </button>
        <button
          type="button"
          className="py-2 text-[#3E4B5C] hover:text-[#0b1325] dark:text-[#9FB5AB] dark:hover:text-[#E9F1EC]"
        >
          Share
        </button>
      </div>
    </article>
  );
}

export default PostCard;