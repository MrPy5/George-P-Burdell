/* =========================================================
   SITE CONTENT: edit this file only.
   Add or remove items freely; the pages rebuild themselves.
   Image paths are relative to index.html (e.g. "images/photo1.jpg").
   Leave a field as "" (or delete it) to skip it.
   ========================================================= */

// Masthead title
var TITLE = "The Method";

/* ---------------------------------------------------------
   TIMELINE EVENTS
   date : shown on the stamp (a year, a month, or any text)
   head : the headline on the clipping
   text : the short blurb shown on the clipping
   note : (optional) longer text for the sticky note. If left
          out, the sticky note shows "text". A blank line
          (\n\n) starts a new paragraph.
   image: (optional) path to a photo that gets pinned around the
          sticky note like a polaroid. For several photos use a
          list: ["images/a.jpg", "images/b.jpg"]
   caption: (optional) italic caption printed on the bottom border of
          the polaroid. With several photos, give a matching list:
          ["Caption for a.jpg", "Caption for b.jpg"]
   color: (optional) "yellow" or "green". Alternates if omitted.
   --------------------------------------------------------- */
var EVENTS = [
  {
    date: "1927",
    head: "Burdell is First Admitted to Tech",
    text: "",
    note: "In 1927, Ed Smith sent two enrollment forms for admission to Georgia Tech. One form was for himself, while on another he put a name that combined George P. Butler, his prep school headmaster, with his friend's mother’s maiden name, Burdell. Both were officially admitted to Tech later that year. With the help of his friends, they would do all of the homework and tests twice, changing the handwriting so teachers wouldn’t catch on. In 1930, Burdell was awarded a bachelor's degree.",
    image: "reportcard.png",
    caption: "Burdell’s Report Card [17]"
  },
  {
    date: "1928",
    head: "Burdell's Revenge by Ordering Furniture",
    text: "",
    note: "After being rejected by a fraternity a student wanted to join, he ordered a truckload of furniture to be delivered to the fraternity, meant to be paid cash on delivery. The order was credited to Burdell.",
    image: "furniture.jpg",
    caption: "Furniture Delivery [8] (Example Image)"
  },
  {
    date: "1941-1945",
    head: "Burdell in WWII",
    text: "",
    note: "During World War II, service members kept the hoax going, with Burdell's name appearing many different times. He appeared on the crew roster of a B-17 Bomber with the 8th Air Force and was credited with twelve missions over Europe. This continued until a Georgia Tech graduate became the new operations officer, recognized the name, and put an end to this part of the prank.",
    image: "wwii.jpg",
    caption: "The 8th Air Force [7]"
  },
  {
    date: "1969",
    head: "Burdell is Enrolled in Every Class",
    text: "",
    note: "Georgia Tech switched from physical to digital registration for classes in 1969. When this change happened, a few people working in the registrar's office enrolled Burdell in every class, amounting to over 3,000 credit hours.",
    image: "bsce.jpg",
    caption: "Burdell's Bachelor in Civil Engineering [17]"
  },
  {
    date: "1990",
    head: "Burdell Completes Every Major",
    text: "",
    note: "Since enrollment, Burdell has completed every undergraduate degree, and many people say that he never really left the school. His first degree was a BS in Mechanical Engineering and he later earned a master's from the same school. At one point, he was also signed up for over 3,000 credit hours in the Georgia Tech class registration database.",
    image: "burdell1.jpg",
    caption: "Burdell's Bachelor in General Science [9]"
  },
  {
    date: "2001",
    head: "TIME Magazine Person of the Year",
    text: "",
    note: "In 2001, George P. Burdell was nearly awarded the title of Time Magazine’s Person of the Year. Time allowed people to nominate anyone for the award, so Georgia Tech students all cast their votes for Burdell. He led the poll with over 36% of all votes cast, and for a while, it seemed like there was nothing that could stop him. However, Time disqualified him immediately upon discovering that he was not a real person. With Burdell out of the running, George W. Bush came out on top and became the Person of the Year.",
    image: "manoftheyear.jpg",
    caption: "Burdell takes the lead in the online poll. [25]"
  },
  {
    date: "Today",
    head: "The Story Continues",
    text: "",
    note: "By sharing a single identity across every decade of the Institute's history, the Georgia Tech community finds common ground in a tradition that bridges the gap between past and present. Whether he is enrolled in a modern lecture hall or memorialized by alumni worldwide, Burdell remains a unifying symbol of institutional pride, school spirit, and the unmistakable camaraderie that defines the Yellow Jacket family.",
    image: "sidebyside.png",
    caption: "Any Yellow Jacket can identify as Burdell. [3]"
  }
];

/* ---------------------------------------------------------
   MINI-STORIES (3 boxes per row on wide screens)
   title: shown on the box
   text : shown on the sticky note. Blank line = new paragraph.
   icon : (optional) small image shown next to the title on the box
   image: (optional) polaroid(s) pinned around the sticky note,
          same as for timeline events
   caption: (optional) italic caption on the polaroid's bottom border
   color: (optional) "yellow" or "green". Alternates if omitted.
   --------------------------------------------------------- */
var STORIES = [
  { title: "Burdell’s Birthday Parties",   text: "Occasionally, students and organizations at Tech throw a birthday party for Burdell. At these parties students honor Burdell in various ways. At one party, they had a giant cake, they gave a presentation about Burdell’s life, and then participated in silly games and contests, such as a pie throwing contest and a phone booth stuffing contest. Although Burdell’s birthday is most widely recognized to be on April 1, the first birthday party ever thrown for Burdell was on September 15, 2000. This party brought lots of people together, as it was only made possible with the combined efforts of several groups, including Presidents’ Council, the Student Center, the Ramblin’ Reck Club, the Alumni Association, the bookstore, Campus Optical, Junior’s, dining services, and the Georgia Tech Band and Cheerleaders. Chris Young, the Master of Ceremonies of this event, stated that a large part of the reason for hosting this event was to create a sense of community at Tech.", icon: "https://uxwing.com/wp-content/themes/uxwing/download/festival-culture-religion/birthday-icon.png", image: "birthday.png", caption: "Burdell's birthday cake [4][17]" },
{ title: "Interviews",   text: "In 2010 and 2011, Marilyn Somers conducted interviews with two alumni, Frank Edward Roper and William Franklin Leslie, who knew Burdell. William Franklin Leslie walked across the stage for Burdell at graduation in 1957. When it was his turn to walk at graduation, he was supposed to give the card with his name to the person who reads off the names. Leslie had both his and Burdell’s name cards, and he was originally going to ask at the end of graduation if they would let Burdell walk across the stage. Instead, he accidentally gave the card reader Burdell’s card instead of his own when it was his turn to walk. Frank Edward Roper was a friend of Leslie’s. In Roper’s interview, he said that one day, he got together with Leslie and their other friend, Dick Manley, and had the idea to enroll Burdell in every single class. He didn’t explain how they carried it out, but he said that it was Dick Manley who managed to enroll Burdell in every class Georgia Tech offered that year.", icon: "interview.png", image: "interviewpic.png", caption: "Alumni that started the Burdell legend. [26][20]" },
  { title: "Burdell’s RAT Cap",   text: "George P. Burdell’s RAT cap tells a story about what he was up to long ago. Based on the football scores visible on the cap, this RAT cap was most likely from the year 1974. The front of the cap shows that Burdell’s hometown is the fictional city of Techville, and that when he made this RAT cap, he was an electrical engineer (one of the many degrees he has earned in his time at Tech). There is a black ring around the button on top of the cap, which indicates that Burdell has completed a co-op. In the second photo, the RAT cap is sitting on top of two books: a biography of Georgia Tech, and a book about statistics. These books were most likely what Burdell was reading at the time.", icon: "cap.png", image: "burdell2.png", caption: "Burdell’s RAT cap [13][14]" },
  { title: "Burdell Was Here Instagram Filter", text: "One way students at Georgia Tech keep the tradition of Burdell alive is by either writing or photoshopping the phrase “Burdell was here” in various places both on and off Tech Campus. In 2022, Scott Dinerman, creative director for the GT Alumni Association, and Marvin Crumbs, fourth-year CM major, worked together to create an Instagram filter that uses augmented reality to put the words “Burdell was here” onto any flat surface. They released the filter on April 1 to honor Burdell’s birthday. This filter made it even easier for people to take Burdell with them wherever they go. While he was talking about why he wanted to make the filter, Scott Dinerman said “Burdell is all of us. It’s just a fun way to create community among students, current students and former students, because we’ve all been there. We all know what it’s like to pull all-nighters and hope that you pass and go to labs and job-hunting.”", icon: "instagram.png", image: "", caption: "", color: "green" },
  { title: "Burdell Cannot Die",  text: "On the 12th of Never, Marilyn Somers conducted an interview with George P. Burdell to learn more about his life and stories. The transcript and recording of the interview will not be made available to the public until Burdell’s death, but there is a freely accessible summary of the interview. In his interview, Burdell shares that in his early life, he went to Joseph Lamar Elementary School, and then got his secondary education at Richmond Academy. In 2002, some researchers at Tech who were friends with Burdell discovered a way to alter one of his chromosomes so that his body would no longer age. The researchers successfully made Burdell immortal, but they destroyed their work shortly after. Burdell said that he plans to continue to spend his life working to further improve Georgia Tech’s reputation.", icon: "grave.png", image: "", caption: "" },
  { title: "George P Burdell Philanthropy",  text: "A well in Africa is humorously attributed to George P. Burdell, adding an international achievement to his already extensive legacy. Despite being a fictional figure, Burdell is credited with helping provide access to clean water for an African community. This playful attribution extends Georgia Tech's long-running tradition of celebrating Burdell's accomplishments, blurring the line between campus legend and reality.", icon: "money.png", image: "well.jpg", caption: "The well in Africa attributed to Burdell [27]" },
{ title: "Burdell & Obama",  text: "On March 10, 2015, former president Barack Obama came to Georgia Tech to announce his Student Aid Bill of Rights. At this event, George P. Burdell was tasked with the important duty of introducing Obama. For some reason, however, Burdell never showed up, so Tiffany Davis, a third-year aerospace engineering major, introduced him instead. At the beginning of his speech, Obama tells the crowd of students, “I understand George P. Burdell was supposed to introduce me today, but nobody could find him. So I want to thank Tiffany for stepping in.” The crowd of Georgia Tech students cheered and applauded, as they thought Obama’s Burdell joke was hilarious.", icon: "prez.png", image: "obama.png", caption: "Obama's speech at Tech [24]" },
{ title: "Burdell and Coca-Cola",   text: "In 1972, Burdell donated 96 shares of Coca-Cola stock, worth $12,480 total, to Furman University. To honor Burdell’s generous donation, Furman University dedicated a bronze plaque to him, and sent it to Georgia Tech. The issue of the Technique published on October 10, 1972 states that the plaque was planned to be put in the Student Center trophy case, but its current whereabouts are unknown.", icon: "cokeicon.png", image: "coke.png", caption: "A Technique Article detailing the Donation [16]" },
{ title: "Works Authored by Burdell",   text: "In addition to his other accomplishments, Burdell has also authored many different works. Sometimes, students at Georgia Tech will state Burdell as the author of something they made to keep themselves anonymous. Other times, students may mention Burdell as one of the leaders of their research study as a joke. For example, a research article published on August 1, 2017 titled “A Taxonomy Approach to Studying How Gamers Review Games,” originally had Burdell listed as one of its authors until Sage Journals removed his name upon discovering that Burdell was not a real person. The Yellow Jacket Confidential, a newsletter published in 1970, was also authored by Burdell. Thirdly, Burdell created several comics for the November 25, 1987 To Hell With Georgia issue of the Technique. The comics make fun of UGA students by insulting their intelligence.", icon: "book.png", image: "author.png", caption: "Burdell is Credited as the Author [31]" },
{ title: "Extra Facts!",   text: "In the issue of the Technique released on February 15, 1952, I. Reportum reveals information about Burdell’s daily life. According to Reportum, Burdell eats only peanuts and cheese crackers, and he enjoys drinking, sharing, and researching Coke. At the time, George was an associate professor who worked in the research department, but sometime prior, he taught classes at Tech. Reportum stated that Burdell is married, and he lives with his wife at 225 North Avenue, N. W., but it is a mystery whether they still live there.", icon: "peanut.png", image: "peanutpic.png", caption: "Humorous Image from Technique [11]" },

];

/* ---------------------------------------------------------
   WHERE IS HE NOW? (3 boxes per row, shown below Mini-Stories)
   Same fields as the mini-stories above:
   title, text, icon, image, caption, color.
   Add new "Where is he now?" boxes here.
   --------------------------------------------------------- */
var NOW = [
  { title: "Burdell In the Band",   text: "George P. Burdell is part of the Georgia Tech Yellow Jacket Marching Band, though he works from the shadows. Burdell is in charge of running the band staff assistants’ email, gtbandstaffassistants@gmail.com. Typically, if there is a mistake with taking attendance during marching band, band students will send Burdell an email. Once Burdell sees the email, he goes into Canvas and fixes their attendance for them.", icon: "marching.png", image: "band.png", caption: "Burdell Responds to a Student's Email [21]" },
  { title: "Georgia P. Burdell",  text: "Recently, more information has surfaced regarding George P. Burdell’s family. Georgia Tech physics professor Dr. Emily Alicea-Munoz saw “Georgia P. Burdell” burn her mouth while trying to drink coffee, and decided it would make for a great practice problem to use in a lecture. This sparked much curiosity among students, as no one had ever heard of Georgia P. Burdell before. The professor revealed to the class that Georgia is the name of George’s twin sister. Previously, it was thought that George P. Burdell had no living biological relatives. Seeing as Georgia was able to hide from the world for nearly a century, elusiveness may run in the family. Perhaps George has more unheard-of relatives who have yet to be found. We may never know.", icon: "woman.png", image: "georgia.png", caption: "Physics problem featuring Georgia [28]" },
  { title: "Report a Burdell Sighting",  text: "Have you ever spotted George P. Burdell around campus or had a class with him? Do you want to share your Burdell story? If so, the Georgia Tech Alumni Association has a website where you can report a Burdell sighting. On the website, there are also stories from a few former students about places they have seen Burdell.", icon: "megaphone.png", image: "sighting.png", caption: "GT Alumni Association Website" },
 
  { title: "Burdell on LinkedIn", text: "George P. Burdell has his own LinkedIn account where he has received 42 recommendations from different people who he’s worked with in the past. According to his profile, he is a regents professor at Georgia Tech. Burdell made a post this year for his 99th birthday announcing that he would be retiring from LinkedIn. However, he revealed immediately after that this was only a joke, and that he had no plans of retiring.", icon: "linkedin.png", image: "linkedinpic.png", caption: "Burdell's LinkedIn Page [10]" },
  { title: "Burdell's Office", text: "George P. Burdell currently has an office on campus located in room 4132 of the Mason Building. No one knows what he does in his office while he's there. While Burdell isn’t in his office, the room functions as the structural engineering, mechanics and materials graduate student office.", icon: "desk.png", image: "office.png", caption: "A Picture Outside of Burdell's Office [23]" }
];

/* ---------------------------------------------------------
   SOURCE TYPES / LEGEND (shown at the bottom of sources.html)
   Each source below has a  type  that matches an  id  here.
   id    : short name used in the sources (type: "newspaper")
   label : the legend title people read. Edit these freely.
   color : the highlight color on the source, matching the sticky
           notes. Choose from: "yellow", "green", "blue", "pink",
           "orange".
   --------------------------------------------------------- */
var SOURCE_LEGEND_TITLE = "Legend";

var SOURCE_TYPES = [
  { id: "archive",   label: "Primary sources",            color: "yellow" },
  { id: "peer", label: "Peer Reviewed Scholarly Secondary Sources",  color: "blue"   },
  { id: "web",       label: "Websites & Online Media",     color: "pink"   },
  { id: "personal",  label: "Personal & Course Materials", color: "orange" }
];

/* ---------------------------------------------------------
   SOURCES (shown on sources.html)
   title : name of the book, article, or page
   by    : author or publication
   year  : (optional) year or date
   url   : (optional) link, must start with http:// or https://
   note  : (optional) what you used it for
   type  : which SOURCE_TYPES id this is (sets the highlight)
   --------------------------------------------------------- */
var SOURCES = [
  { title: "Burdell, George P., 1927 January 27", by: "Georgia Tech Archives Finding Aids", year: "1927", url: "https://finding-aids.library.gatech.edu/repositories/2/archival_objects/110247", note: "", type: "archive" },
  { title: "“Burdell’s birthday bash becomes tradition.”", by: "Anthony Ritz, The Technique, pp. 11–13", year: "22 Sept. 2000", url: "https://repository.gatech.edu/atmire-ds/be44a605-d84f-49b3-a992-7d87d717f04a/page/11", note: "", type: "archive" },
  {title: "Burdell WikiWorld.png", by: "Greg Williams", year: "September 2, 2007", url: "https://commons.wikimedia.org/wiki/File:Burdell_WikiWorld.png", note: "", type: "web"},
  { title: "Certificate, George P. Burdell, Undated", by: "Georgia Tech Archives Finding Aids", year: "", url: "https://finding-aids.library.gatech.edu/repositories/2/archival_objects/11350", note: "", type: "archive" },
  { title: "College Sports Traditions: Picking up Butch, Silent Night, and Hundreds of Others", by: "Stan Beck and Inc ebrary, The Scarecrow Press, Inc.", year: "2013", url: "http://prx.library.gatech.edu/login?url=http://site.ebrary.com/lib/gatech/docDetail.action?docID=10768646", note: "", type: "peer" },
  { title: "“Corrigendum.”", by: "Simulation & Gaming, vol. 48, no. 4, p. 579", year: "2017", url: "https://doi.org/10.1177/1046878117725857", note: "", type: "peer" },
  {title: "Crew Pilot: Glenn W. Dye", by: "100th Bomb Group Foundation", year: "", url: "https://100thbg.com/crew/?crew_id=1434", note: "", type: "web"},
  { title: "Facebook Group Post", by: "Unknown (Facebook group contributor)", year: "", url: "https://www.facebook.com/groups/709087063100668/posts/800130183996355/", note: "", type: "web"},
  { title: "George P. Burdell", by: "Georgia Tech Alumni Association", year: "", url: "https://www.gtalumni.org/news/georgia-tech-traditions/george-p-burdell.html", note: "", type: "web" },
  { title: "George P Burdell (LinkedIn)", by: "George P. Burdell, LinkedIn", year: "2026", url: "https://www.linkedin.com/in/ramblingreckhelluvaengineer", note: "", type: "personal" },
  { title: "“George P. Burdell Gets Publicity, Wife, New Job.”", by: "I. Reportum, The Technique, p. 5", year: "15 Feb. 1952", url: "https://repository.gatech.edu/atmire-ds/32936508-cc82-4e47-ac5c-7d6c55f26b55/page/5", note: "", type: "archive" },
  { title: "“George P. Burdell Here, There and Everywhere.”", by: "Abigail Mathews, The Technique, p. 10", year: "8 Apr. 2022", url: "https://repository.gatech.edu/atmire-ds/6ac0efdb-cd1d-41a9-82f0-9b291efae820/page/7", note: "", type: "archive" },
  { title: "George P. Burdell rat cap, undated", by: "VAUA200-162, Box 1, Folder 19. Office of Institute Communications and Public Affairs (ICPA) Visual Materials, VAUA200. Archives and Special Collections, Library, Georgia Institute of Technology", year: "", url: "", note: "", type: "archive" },
  { title: "George P. Burdell’s rat cap, 2 books, undated", by: "Georgia Tech Library, Atlanta", year: "", url: "https://finding-aids.library.gatech.edu/repositories/2/archival_objects/11349", note: "", type: "archive" },
  { title: "“George P. Burdell the Spirit of Georgia Tech.”", by: "G. White, The Atlanta Constitution (ProQuest)", year: "13 Feb. 1977", url: "https://www.proquest.com/newspapers/george-p-burdell-spirit-georgia-tech/docview/1619673746/se-2", note: "", type: "archive" },
  { title: "“‘George P.’ Strikes Again, Gives $12,480 to Furman.”", by: "The Technique, p. 1", year: "10 Oct. 1972", url: "https://repository.gatech.edu/atmire-ds/d20321fa-baff-48a5-848f-ca917d06f90e/page/1", note: "", type: "archive" },
  { title: "Georgia Tech Traditions: George P. Burdell", by: "Georgia Tech Traditions", year: "", url: "https://www.traditions.gtorg.gatech.edu/gpb.html", note: "", type: "web" },
  { title: "Icon Set", by: "FlatIcon", year: "2026", url: "https://www.flaticon.com", note: "", type: "web" },
  { title: "“I’ll Be There for You: Generating Sustained Student Connectedness from the Beginning.”", by: "Student Success [Brisbane], vol. 16, no. 1, pp. 82–90", year: "Feb. 2025", url: "https://doi.org/10.5204/ssj.3527", note: "", type: "peer" },
  { title: "“Leslie, William Franklin, 2010 May 05.”", by: "Marilyn Somers, Georgia Tech Archives Finding Aids", year: "5 May 2010", url: "https://finding-aids.library.gatech.edu/repositories/2/archival_objects/110743", note: "", type: "archive" },
  { title: "“Monday and Wednesday Practice Attendance.”", by: "George Burdell, email (gtbandstaffassistants@gmail.com)", year: "3 Sep. 2026", url: "", note: "", type: "personal" },
  { title: "“Obama Announces Student Bill of Rights at Georgia Tech on 3/10/15.”", by: "Georgia Tech, YouTube", year: "13 Mar. 2015", url: "https://www.youtube.com/watch?v=6JnnYymMs1I", note: "", type: "web" },
  { title: "Outside of Burdell’s Office", by: "Aiden Pierce", year: "2026", url: "", note: "", type: "personal" },
  { title: "President Barack Obama", by: "Curtis Compton, The Atlanta Journal-Constitution", year: "2015", url: "https://www.ajc.com/news/local/photos-president-obama-visit-atlanta/wqPc4Ef0bAYqVc7XhCLYNM/", note: "", type: "web" },
  { title: "“Person of the Year 2001 – TIME.”", by: "TIME.com", year: "2001", url: "https://content.time.com/time/specials/packages/completelist/0,29569,2020227,00.html", note: "", type: "web" },
  { title: "Roper, Frank Edward, 2011 February 22", by: "Georgia Tech Archives Finding Aids", year: "2011", url: "https://finding-aids.library.gatech.edu/repositories/2/archival_objects/111036", note: "", type: "archive" },
  { title: "“Super Supporter Feature: A Donor Honoring George P. Burdell — Water for South Sudan.”", by: "Abdul Raheem, Water for South Sudan", year: "20 Dec. 2022", url: "https://www.waterforsouthsudan.org/blog/super-supporter-feature-a-donor-honoring-george-p-burdell", note: "", type: "web" },
  { title: "“Thermal Energy.”", by: "Emily Alicea, Canvas (PowerPoint presentation annotated by Emily Alicea)", year: "26 Oct. 2026", url: "https://canvas.gatech.edu/", note: "", type: "personal" },
  { title: "“The Use of Ritual and Ceremony in Strengthening Institutional Affiliation among First-Year Students.”", by: "Michael J. Siegel, The Journal of College Orientation and Transition, vol. 15, no. 2, pp. 7–19", year: "Spring/Summer 2008", url: "https://doi.org/10.24926/jcotr.v15i2.2692", note: "", type: "peer" },
  { title: "“THWG.”", by: "The Technique, vol. 73, no. 14. SMARTech, Georgia Tech Digital Repository", year: "25 Nov. 1987", url: "https://smartech.gatech.edu/", note: "", type: "archive" },
  { title: "Yellow Jacket Confidential, 1958–1970", by: "Yellow Jacket Confidential Newsletter, UP036. Archives and Special Collections, Library, Georgia Institute of Technology", year: "1958–1970", url: "", note: "", type: "archive" }
];


/* ---------------------------------------------------------
   SIDE-COLUMN COMICS
   Listed images repeat down the left and right margins.
   The first half go on the left, the second half on the right.
   --------------------------------------------------------- */
var COMICS = [
  { src: "comic1.png", cap: "Figure 1" },
  { src: "comic2.png", cap: "Figure 2" },
  { src: "comic3.png", cap: "Figure 3" },
  { src: "comic4.png", cap: "Figure 4" },
  { src: "comic5.png", cap: "Figure 5" },
  { src: "comic6.png", cap: "Figure 6" }
];