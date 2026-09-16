export default function CheckThisOutPage() {
  const posts = [
    { title: "Little Ripper Pigeon Documentary", date: "6/6/2019", content: null },
    { title: "Blue Mountain OLR", date: "3/7/2018", content: "Please check out Rich Fox's one loft race, he is a huge supporter of our club and we should support his race. Click here to check it out.", link: "https://bluemountainoneloftrace.net" },
    { title: "Come fly with us!!", date: "2/11/2018", content: null, pdf: "/posts/come_fly_with_us_2018.pdf", pdfSize: "844 kb" },
    { title: "Cool New Pigeon Documentary", date: "1/17/2018", content: null },
    { title: "Pay your dues!!!", date: "1/17/2018", content: "Hey everyone new year, you know what that means! New 2018 bands and your dues...are DUE! Don't forget to pay them!" },
    { title: "Symptom Chart with Diseases", date: "2/22/2017", content: "Check out this website, you click on the symptom your birds are having and it takes you to the possible diseases that the bird may have for better treatment.", link: "http://www.chevita.com/en/pigeons/symptoms/" },
    { title: "Major Sickness in pigeons going around", date: "1/3/2017", content: "The NPA Board of Directors is well aware of the significant losses of pigeons some breeders have had in the recent months. Recommendations include: Avoid overcrowding, quarantine birds after events, vaccinate for PMV, and contact Dr. Eva Endelton (814-863-0837) for laboratory posting." },
    { title: "One of the Best EVER, Dick Evans of Myrtle Loft", date: "12/2/2016", content: null },
    { title: "One on one with champion Jose Thone", date: "10/14/2016", content: null },
    { title: "Check out a new line of pigeon supplements!!!", date: "9/25/2016", content: null, link: "https://www.kastlepigeon.com/" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-green-900 mb-4 text-center">Check This Out</h1>
      <p className="text-center text-gray-600 mb-8">On this page there will be blog posts about interesting topics and videos relating to pigeons.</p>

      <div className="space-y-6">
        {posts.map((post, index) => (
          <article key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="text-lg font-bold text-green-900">{post.title}</h2>
              <span className="text-sm text-gray-500">{post.date}</span>
            </div>
            {post.content && <p className="text-gray-700 mb-3">{post.content}</p>}
            {post.link && <a href={post.link} target="_blank" rel="noopener noreferrer" className="text-green-900 underline text-sm">{post.link}</a>}
            {post.pdf && <a href={post.pdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-green-900 underline text-sm">📄 Printable Version ({post.pdfSize})</a>}
          </article>
        ))}
      </div>
    </div>
  );
}
