// Blog post index — single source of truth for /blog listing and for
// linking posts into the /prepare roadmap stages (Roadmap.astro reads
// `stageId` to know which stage's `free` array to attach an "Article" item
// to). Add a new post here, then create src/pages/blog/[slug].astro.
//
// `date` is deliberately month-precision ("September 2026"), not a specific
// day — these are evergreen posts adapted from podcast/newsletter material,
// not dated news, and picking a specific day would imply a publish-date
// accuracy we don't actually have.
export const blogPosts = [
{
  "slug": "what-does-a-dad-do-at-prenatal-appointments",
  "title": "What Does a Dad Do at Prenatal Appointments? Your Job in the Room",
  "dek": "You're not there to hold her purse. Here's what to ask, what to write down, and which visits to clear your calendar for.",
  "description": "What a dad does at prenatal appointments: bring questions, take notes, learn what's next, and support her. Plus which visits to prioritize if you can't make them all.",
  "stageId": "12wk",
  "image": "/images/blog/covers/what-does-a-dad-do-at-prenatal-appointments.jpg",
  "readTime": "6 min read",
  "faqs": [
    {
      "q": "Should dads go to prenatal appointments?",
      "a": "Yes, if she wants you there and you can make it. You hear the information firsthand, you can ask your own questions, and she doesn't have to be the only one keeping track. Ask her which visits matter most to her, because it's her appointment and her call."
    },
    {
      "q": "Which prenatal appointments should a dad not miss?",
      "a": "If you can only make a few, ask her first. Good ones to prioritize are the first visit, the anatomy scan at around 18 to 22 weeks, any visit where you expect test results or a big decision, and a third trimester visit where you talk through birth preferences."
    },
    {
      "q": "What questions should a dad ask at a prenatal appointment?",
      "a": "Ask what they're checking today, what's coming before the next visit, what symptoms mean you should call, what number to call after hours, and what you can do at home to help. Check with her beforehand so your questions back hers up instead of talking over them."
    },
    {
      "q": "How often are prenatal appointments?",
      "a": "A common schedule is every four weeks until about 28 weeks, every two weeks until about 36 weeks, then weekly until birth. Some practices now tailor the schedule to the patient, and twins or a higher risk pregnancy can mean more visits. Her care team will give you the real one."
    },
    {
      "q": "Can I take time off work for my partner's prenatal appointments?",
      "a": "Maybe. In the US, eligible employees can use unpaid FMLA leave when they're needed to care for a spouse during her prenatal care. Not every employer or employee qualifies, and unmarried partners may not be covered. Ask HR what applies to you, including sick time, PTO, or flexible hours."
    },
    {
      "q": "What if I can't go to the appointment?",
      "a": "Add your questions to a shared note before she goes, ask if she'd like you to join by phone or video, and check that the office allows it. Afterward, ask how it went and how she's feeling, then take one follow-up task off her list."
    }
  ],
  "date": "January 2027",
  "isoMonth": "2027-01",
  "source": "Informed by Mike's Womb Watch updates and our episode \"What Should I Focus On Right Now? Pregame for Fatherhood Before Baby Arrives\" on The Dudela Podcast."
},
{
  "slug": "what-to-pack-in-hospital-bag-for-dad",
  "title": "What Should a Dad Pack in the Hospital Bag? The List We Actually Use",
  "dek": "Pack like you're staying too, because you are. Here's what goes in your bag, what to grab for her, and what we learned the hard way.",
  "description": "What to pack in a hospital bag for dad: clothes, pillow, snacks, chargers, documents, and what to bring for her recovery, from two dads who've done it.",
  "stageId": "hospital",
  "image": "/images/blog/covers/what-to-pack-in-hospital-bag-for-dad.jpg",
  "readTime": "6 min read",
  "faqs": [
    {
      "q": "What should a dad pack in his hospital bag?",
      "a": "Pack two days of comfortable clothes, your own pillow, a phone charger with a long cord, toiletries, snacks and a water bottle, cash or a card for parking and vending, and anything you take daily. Many dads also bring a sleeping pad, because the couch in the room is rarely comfortable."
    },
    {
      "q": "When should we pack the hospital bag?",
      "a": "Most couples aim to have bags packed by about 36 weeks, earlier if the pregnancy is high risk or her care team expects an early delivery. Keep the bags by the door or in the car so nobody is packing in a hurry."
    },
    {
      "q": "What do dads forget to pack for the hospital?",
      "a": "The most common misses are a long phone charger, snacks for himself, a pillow, a change of clothes, and the car seat already installed. Paperwork like ID and insurance cards is easy to forget in the rush too."
    },
    {
      "q": "Should we pack for a C-section even if we're planning a vaginal birth?",
      "a": "It's worth packing a few things for both. Recovery after a C-section is different, so high-waisted underwear, loose clothes that don't sit on the incision, and a small pillow to hold against her belly in the car can make a big difference if plans change."
    },
    {
      "q": "What should dads wear to the hospital for the birth?",
      "a": "Comfortable layers. Hospital rooms swing between hot and cold, and you may be there for a day or more. Sweatpants, a T-shirt, a hoodie, and easy shoes are perfect. Bring a second set in case of spills."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Informed by our episodes \"Do This Before the Baby Comes\" and \"What Moms Need from Dads Before Baby Arrives\" with Abigail on The Dudela Podcast."
},
{
  "slug": "how-to-write-a-birth-plan-dad",
  "title": "How to Write a Birth Plan Together (and the Dad's Job in It)",
  "dek": "A birth plan isn't a script. It's a conversation you have before the room gets loud. Here's how to have it, and what to do when the plan changes anyway.",
  "description": "How to write a birth plan as a couple: what to decide together, how to keep it to one page, the dad's role in the delivery room, and what to do when plans change.",
  "stageId": "third-tri",
  "image": "/images/blog/covers/how-to-write-a-birth-plan-dad.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "What should be included in a birth plan?",
      "a": "Keep it to one page: who will be in the room, her preferences for pain relief and moving around during labor, what matters right after birth (skin to skin, cord clamping, feeding), and what you want if plans change, such as a C-section or a NICU stay. Review it with her care team before the due date."
    },
    {
      "q": "What is the dad's role in a birth plan?",
      "a": "Help her think it through, know it well enough to speak up for it, and keep the care team informed when she can't. Your job isn't to make the medical calls. It's to make sure she gets the information and the time she needs to make them."
    },
    {
      "q": "How long should a birth plan be?",
      "a": "One page. Nurses and doctors are busy, and a short list of clear preferences is much more likely to be read and followed than several pages."
    },
    {
      "q": "What if the birth plan doesn't go as planned?",
      "a": "Plans change often, and that isn't failure. Decide ahead of time what matters most to her if things change, ask the care team questions so she understands each option, and keep the focus on a healthy mom and baby."
    },
    {
      "q": "When should you write a birth plan?",
      "a": "Most couples start around the end of the second trimester or early third trimester, then bring it to a prenatal visit to talk it through with her OB or midwife. That leaves time to adjust it before the due date."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Informed by Mike and Abigail's birth story and our episode \"What Moms Need from Dads Before Baby Arrives\" on The Dudela Podcast."
},
{
  "slug": "what-does-a-doula-do",
  "title": "What Does a Doula Do, and Is It Worth It? A Dad's Guide",
  "dek": "A doula doesn't replace you. A good one makes you better at your job in the delivery room. Here's what they do, what they don't, and how to decide.",
  "description": "What does a doula do? A dad's guide to birth and postpartum doulas, how they work with you in the delivery room, what they cost, and questions to ask.",
  "stageId": "third-tri",
  "image": "/images/blog/covers/what-does-a-doula-do.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "What does a doula do during labor?",
      "a": "A birth doula gives continuous emotional and physical support: comfort measures like massage and counter pressure, help with positions and breathing, information about what's happening, and encouragement for both parents. Doulas don't do medical tasks or make medical decisions."
    },
    {
      "q": "Will a doula replace me in the delivery room?",
      "a": "No. A good doula supports you both. She can show you where to press, suggest when to switch positions, and give you a break to eat or step out, so you can stay present for your partner."
    },
    {
      "q": "How much does a doula cost?",
      "a": "It varies a lot by city and experience. Ask what's included, such as prenatal visits, on-call time, and postpartum check-ins. Some insurance plans, state Medicaid programs, and HSA or FSA accounts may cover part of the cost, so check before you decide."
    },
    {
      "q": "What's the difference between a birth doula and a postpartum doula?",
      "a": "A birth doula supports you before and during labor. A postpartum doula helps at home after the baby comes, with feeding support, newborn care, light household help, and giving both parents a chance to rest."
    },
    {
      "q": "When should we hire a doula?",
      "a": "Many couples start looking in the second trimester, since popular doulas book up. Interviewing a few around 20 to 28 weeks gives you time to build a relationship before the birth."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Related to our episode \"So...What Does A Doula Do?\" on The Dudela Podcast."
},
{
  "slug": "how-to-split-night-shifts-with-a-newborn",
  "title": "How to Split Night Shifts With a Newborn (So You Both Get Some Sleep)",
  "dek": "Two shifts beat two zombies. Here's how to split the night, what your job is at 2 AM, and how to make the plan before you're too tired to make one.",
  "description": "How to split night shifts with a newborn: a simple two-shift schedule, the dad's job at 2 AM when she's breastfeeding, safe sleep basics, and how to stick to it.",
  "stageId": "first-night",
  "image": "/images/blog/covers/how-to-split-night-shifts-with-a-newborn.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "How do you split night shifts with a newborn?",
      "a": "Split the night into two blocks so each parent gets one protected stretch of sleep. A common starting point is one parent covering about 9 PM to 2 AM and the other covering 2 AM to 7 AM. Adjust it around feeding, work schedules, and who handles short sleep better."
    },
    {
      "q": "How can dad help at night if mom is breastfeeding?",
      "a": "Own everything except the feed: get the baby, change the diaper, bring the baby to her with water and a snack, then burp and resettle so she can go straight back to sleep. If she pumps or you use some bottles, you can take whole feeds too."
    },
    {
      "q": "Should both parents get up for every night feeding?",
      "a": "Usually not. Two exhausted parents are worse than one rested one. Take turns so at least one of you is sleeping at any given time, and swap or adjust when one of you is running on empty."
    },
    {
      "q": "When do newborns start sleeping longer at night?",
      "a": "It varies a lot. Newborns wake to eat around the clock in the first weeks, and longer stretches come gradually over the first few months. Ask your pediatrician what's right for your baby, especially about feeding at night."
    },
    {
      "q": "What if one parent can't sleep during their off shift?",
      "a": "Make the off shift as easy to sleep through as possible: a different room if you can, earplugs, a white noise machine, and phones on do not disturb. If sleep stays hard for weeks even when you get the chance, talk to a doctor."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Built from our newborn sleep hub and our own nights with twins, plus our episode \"Finding Your Rhythm as a New Dad\" on The Dudela Podcast."
},
{
  "slug": "how-to-plan-paternity-leave",
  "title": "How to Plan Paternity Leave: A Step-by-Step Guide for Dads",
  "dek": "Most dads wing it and wish they hadn't. Here's how to figure out what you can take, when to take it, and how to talk to your boss without making it weird.",
  "description": "How to plan paternity leave: what leave you can take (FMLA and state paid leave), when to ask, how to time it around the birth, and how to come back without checking out.",
  "stageId": "12wk",
  "image": "/images/blog/covers/how-to-plan-paternity-leave.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "How much paternity leave can a dad take?",
      "a": "It depends on your employer and your state. The federal FMLA gives eligible employees up to 12 weeks of unpaid, job-protected leave, and a growing number of states, including Colorado, California, New York, and Washington, offer paid family leave. Your company may offer more."
    },
    {
      "q": "When should I tell my boss about paternity leave?",
      "a": "Most dads tell their manager early in the second trimester, once you and your partner are ready to share the news. FMLA asks for 30 days notice when the leave is foreseeable, but more notice makes planning easier for everyone."
    },
    {
      "q": "Should I take paternity leave all at once or split it up?",
      "a": "Many dads take the first two weeks right after the birth, then save some leave for when their partner goes back to work or when family help leaves. Check whether your employer and state program allow splitting it up."
    },
    {
      "q": "Does FMLA leave have to be taken right after birth?",
      "a": "No. Under FMLA, leave to bond with a new child can be taken any time within the first 12 months after birth, though your employer may need to approve taking it in pieces."
    },
    {
      "q": "Can I take paternity leave if my company doesn't offer it?",
      "a": "Possibly. If you qualify for FMLA, you can take unpaid, job-protected leave even without a company policy, and your state may offer paid family leave. You may also be able to use vacation or sick time. Ask HR what applies to you."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Related to our episode \"How to Balance Work and a Newborn Without Losing Your Mind\" on The Dudela Podcast."
},
{
  "slug": "first-week-home-with-a-newborn",
  "title": "The First Week Home With a Newborn: What Dads Should Actually Do",
  "dek": "The hospital sends you home with a baby and a folder. Here's what to set up before, what to own once you're there, and what to let go.",
  "description": "What to do the first week home with a newborn: how dads can set up the house, protect her recovery, handle visitors, feeding and nights, and know when to call the doctor.",
  "stageId": "first-night",
  "image": "/images/blog/covers/first-week-home-with-a-newborn.jpg",
  "readTime": "6 min read",
  "faqs": [
    {
      "q": "What should a dad do the first week home with a newborn?",
      "a": "Protect her recovery, own the house, and learn the baby. Handle meals, laundry, dishes, and visitors, take real night shifts, change diapers and soothe, and keep track of feeding and follow-up appointments with her."
    },
    {
      "q": "How do you prepare the house for a newborn?",
      "a": "Stock up on diapers, wipes, and easy food, set up a safe sleep space and a few changing stations, know where all the baby gear lives, and have freezer meals ready. Doing this a few weeks before the due date saves a lot of stress later."
    },
    {
      "q": "Should we have visitors the first week home with a baby?",
      "a": "It's up to you as a couple. Many families keep the first week quiet. Decide your rules ahead of time, and let dad be the one who communicates them to family and friends."
    },
    {
      "q": "When should we call the doctor in the first week?",
      "a": "Call your pediatrician or her care team whenever something feels off. Before you leave the hospital, ask for the list of warning signs for both mom and baby, and keep it somewhere you can see it."
    },
    {
      "q": "How do I help my wife recover after birth?",
      "a": "Take everything you can off her plate: meals, dishes, laundry, visitors, and baby care other than feeding. Bring water and food without being asked, help her keep track of medications and follow-up appointments, and follow her care team's recovery instructions."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Informed by our episodes \"Do This Before the Baby Comes\" and \"What Moms Need from Dads Before Baby Arrives\" on The Dudela Podcast."
},
{
  "slug": "how-to-prepare-to-be-a-dad-emotionally",
  "title": "How Do I Prepare to Be a Dad Emotionally? 7 Things That Actually Help",
  "dek": "Excited and terrified at the same time is normal. Here's how to get your head right before the baby comes, so you're not figuring it out at 2 AM.",
  "description": "How to prepare to be a dad emotionally: naming the fear, talking with your partner and other dads, deciding what kind of dad you want to be, and building support now.",
  "stageId": "8wk",
  "image": "/images/blog/covers/how-to-prepare-to-be-a-dad-emotionally.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "Is it normal to be scared of becoming a dad?",
      "a": "Yes. Most expecting dads feel excited and scared at the same time, about money, the birth, their relationship, and whether they'll be good at it. The fear usually shrinks once you say it out loud and start doing small, practical things."
    },
    {
      "q": "How can I prepare mentally for fatherhood?",
      "a": "Name what you're worried about, talk about it with your partner and at least one other dad, decide what kind of dad you want to be, take care of your sleep and health, and learn a few practical skills so the unknowns feel smaller."
    },
    {
      "q": "What should a first-time dad do during pregnancy?",
      "a": "Go to appointments when you can, learn about labor and newborn care, take on more of the household work, plan money and leave, and talk with your partner about the birth and the first weeks home."
    },
    {
      "q": "What if I don't feel connected to the baby during pregnancy?",
      "a": "That's common for dads. The connection often grows after birth through everyday care like holding, changing, and soothing. Being involved during the pregnancy helps, but you're not behind if it takes time."
    },
    {
      "q": "How do I talk to my partner about my fears about becoming a dad?",
      "a": "Pick a calm moment, start with what you're excited about, then name one or two specific worries. Ask how she's feeling too. You're not looking for her to fix it. You're letting her in so neither of you carries it alone."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Informed by our episodes \"What Should I Focus On Right Now? Pregame for Fatherhood\" and \"The Emotional Side of Fatherhood Nobody Talks About\" on The Dudela Podcast."
},
{
  "slug": "going-back-to-work-after-baby-dad",
  "title": "Going Back to Work After Baby: A Dad's Guide to the First Week Back",
  "dek": "Leave ends, and suddenly you're the guy at the office and the guy at home. Here's how to plan the handoff and keep work from taking over the house.",
  "description": "Going back to work after paternity leave: how to plan the handoff with your partner, what to do your first week back, and how to stay present at home.",
  "stageId": "return-work",
  "image": "/images/blog/covers/going-back-to-work-after-baby-dad.jpg",
  "readTime": "4 min read",
  "faqs": [
    {
      "q": "How do I prepare to go back to work after paternity leave?",
      "a": "Two weeks out, talk with your partner about what the work week will look like for her, do a dry run of the morning routine, and plan a lighter first week at work if you can. Decide together which household jobs stay yours."
    },
    {
      "q": "Is it normal to feel guilty going back to work after a baby?",
      "a": "Yes. Many dads feel guilty leaving, and some feel relieved, then guilty about the relief. Both are normal. What matters is being fully present when you're home and staying in touch with your partner during the day."
    },
    {
      "q": "How can I help my wife when I go back to work?",
      "a": "Check in midday, own specific jobs before and after work, give her a real break when you get home, and protect your nights and weekends from work. Ask her directly what would help most."
    },
    {
      "q": "What if I have to travel for work with a newborn at home?",
      "a": "Talk about it early, plan extra help while you're gone, keep travel short where you can, and stay connected with video calls. When you're back, take over so she gets real time off."
    },
    {
      "q": "How long does it take to adjust to work after having a baby?",
      "a": "Most dads say the first two to four weeks are the hardest. Sleep, new routines, and the emotional shift all take time. Plan a lighter first week if you can, and check in with your partner regularly about what's working."
    },
    {
      "q": "What do I do if I can't focus at work after the baby?",
      "a": "It's normal to be distracted and tired. Prioritize the few things that matter most each day, use breaks to check in at home so you're not worrying, and protect your sleep. If you feel low or anxious most days for weeks, talk to a doctor."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Related to our episodes \"Traveling Dad: Work Trips, Dad Guilt, and Growth\" and \"Decide Who You're Going to Let Down\" on The Dudela Podcast."
},
{
  "slug": "how-to-be-a-good-dad-when-you-didnt-have-one",
  "title": "How to Be a Good Dad When You Didn't Have One",
  "dek": "You don't need a great example to become a great dad. You need to decide on purpose, and keep showing up.",
  "description": "How to be a good dad when you didn't have a good father: naming what you want to change, finding other examples, repairing when you slip, and getting support.",
  "stageId": "12wk",
  "image": "/images/blog/covers/how-to-be-a-good-dad-when-you-didnt-have-one.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "Can you be a good dad if you didn't have a good father?",
      "a": "Yes. Many great dads didn't have one. What matters is deciding on purpose what you want to do differently, finding other examples to learn from, and repairing quickly when you fall back into old patterns."
    },
    {
      "q": "How do I stop repeating my father's mistakes?",
      "a": "Name the specific patterns you want to change, notice what triggers them (often stress and exhaustion), plan what you'll do instead, and apologize to your partner or child when you slip. Therapy can help a lot here."
    },
    {
      "q": "Where can I find a father figure as an adult?",
      "a": "Look for older dads you respect at work, in your faith community, in your family, or in dad groups. You don't need one perfect mentor. You can learn different things from different people."
    },
    {
      "q": "Should I apologize to my kids when I mess up?",
      "a": "Yes. A short, honest apology teaches your kid that mistakes can be repaired. It's one of the most powerful things a dad who didn't grow up with it can do."
    },
    {
      "q": "Does having a bad father make you a bad father?",
      "a": "No. Your childhood shapes your defaults, but it doesn't decide your future. Dads who reflect on their past, learn new skills, and get support often become exactly the kind of father they wished they'd had."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Related to our episodes \"Becoming the Dad You Never Had\" and \"You Are Becoming Your Dad, and That is Okay\" on The Dudela Podcast."
},
{
  "slug": "setting-boundaries-with-in-laws-after-baby",
  "title": "How to Set Boundaries With In-Laws (and Your Parents) After the Baby",
  "dek": "Everyone loves the baby. That's the problem. Here's how to protect your new family without starting a family war.",
  "description": "How to set boundaries with in-laws and your own parents after a baby: deciding together, who delivers the message, visitor rules, and handling pushback kindly.",
  "stageId": "first-night",
  "image": "/images/blog/covers/setting-boundaries-with-in-laws-after-baby.jpg",
  "readTime": "4 min read",
  "faqs": [
    {
      "q": "How do you set boundaries with in-laws after a baby?",
      "a": "Agree on the rules as a couple first, then have each partner talk to their own family. Be clear, kind, and specific about visits, holding the baby, advice, and timing, and explain it as what's best for your new family right now."
    },
    {
      "q": "Who should talk to the in-laws about boundaries?",
      "a": "Usually each partner handles their own parents. Your family will take it better from you, and it keeps your partner from being cast as the bad guy."
    },
    {
      "q": "How long should we wait before having visitors after the baby?",
      "a": "There's no rule. Many couples keep the hospital and first week quiet and then invite close family in short visits. Decide what feels right for her recovery and your family, and adjust as you go."
    },
    {
      "q": "What do I do if my parents ignore our boundaries?",
      "a": "Restate the boundary calmly and privately, and follow through, for example by ending a visit early. Back your partner up every time. Consistency matters more than winning the argument."
    },
    {
      "q": "How do I tell my mom she can't come to the hospital?",
      "a": "Tell her early, warmly, and clearly, and make it about what your partner needs. For example: we want you to meet the baby so much, and we're keeping the hospital just us. We'll call you as soon as we're home and ready."
    },
    {
      "q": "What if my partner and my parents don't get along?",
      "a": "Your job is to back your partner. Handle your own parents directly, keep her out of the middle, and set clear limits on visits and advice. Show your parents respect, but make it clear your new family comes first."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Related to our episode \"Family Matters: Parents, In Laws, and Protecting Your New Family\" on The Dudela Podcast."
},
{
  "slug": "what-should-a-dad-do-for-the-baby-shower",
  "title": "What Should a Dad Do for the Baby Shower? (Even If It's Not Your Party)",
  "dek": "The shower is one afternoon. Showing up for her before, during, and after it is the part people remember.",
  "description": "What should a dad do for the baby shower: helping with the registry and planning, what to do at a co-ed shower, and handling thank-yous and gear afterward.",
  "stageId": "shower",
  "image": "/images/blog/covers/what-should-a-dad-do-for-the-baby-shower.jpg",
  "readTime": "4 min read",
  "faqs": [
    {
      "q": "Should the dad go to the baby shower?",
      "a": "If you're invited, yes. Many showers are co-ed now. Even if it's not your party, helping with the registry, setup, and everything afterward is a big way to support her."
    },
    {
      "q": "What does a dad do at a baby shower?",
      "a": "Greet guests, help with food and setup, keep track of gifts and who gave them, take photos, and handle cleanup so she can enjoy the day. If she wants, open gifts together."
    },
    {
      "q": "How can a dad help with the baby registry?",
      "a": "Build it together. Research the big items like the car seat, stroller, and safe sleep space, set a budget for what you'll buy yourselves, and keep the list practical."
    },
    {
      "q": "What should we do after the baby shower?",
      "a": "Write thank-you notes together, return or exchange duplicates, and wash, assemble, and organize the gear before the baby comes, especially the car seat."
    },
    {
      "q": "What does a dad buy for a baby shower?",
      "a": "If you're the dad-to-be, you usually don't bring a gift, but a small gift or note for your partner goes a long way. If you're a guest, buy from the registry, or bring something practical like diapers or a meal gift card."
    },
    {
      "q": "When should the baby shower be?",
      "a": "Many showers happen somewhere around 28 to 34 weeks, early enough that she's comfortable and you have time to organize the gear. It's up to you and the host."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Related to our episode \"What Moms Actually Need From Dads\" on The Dudela Podcast."
},
{
  "slug": "how-to-get-finances-ready-for-a-baby",
  "title": "How to Get Your Finances Ready for a Baby: A Dad's Checklist",
  "dek": "You don't need to be rich to be ready. You need a few money moves done before the baby comes. Here's the list.",
  "description": "How to get your finances ready for a baby: a simple budget, emergency fund, insurance, leave, childcare, life insurance, a will, and easy wins for dads on a budget.",
  "stageId": "12wk",
  "image": "/images/blog/covers/how-to-get-finances-ready-for-a-baby.jpg",
  "readTime": "4 min read",
  "faqs": [
    {
      "q": "How do I financially prepare for a baby?",
      "a": "Build a simple budget that includes leave and childcare, grow an emergency fund, understand your health insurance costs for the birth, plan for any unpaid leave, and get life insurance and a will in place."
    },
    {
      "q": "How much should we save before having a baby?",
      "a": "There's no single number. A common goal is enough to cover the out-of-pocket cost of the birth under your insurance, any unpaid leave, and a few months of essential expenses in an emergency fund."
    },
    {
      "q": "Do I need life insurance when I have a baby?",
      "a": "If anyone depends on your income, life insurance is worth looking at. Term life insurance is usually the simplest and most affordable option for young families. Compare quotes and talk to a professional if you're unsure."
    },
    {
      "q": "How soon do I need to add the baby to my health insurance?",
      "a": "Most plans give you a short window after birth, often 30 days. Check your plan's rules before the due date so you don't miss it."
    },
    {
      "q": "Should we start a college fund when the baby is born?",
      "a": "Only after the basics are covered: an emergency fund, insurance, and your own retirement savings. If you have room after that, a 529 plan is a common option. Talk to a financial professional for advice about your situation."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Related to our episodes \"Easy Financial Wins For Dads, Even on a Budget\" and \"How Much is This Baby Really Going to Cost Me?\" on The Dudela Podcast."
},
{
  "slug": "trying-to-conceive-stress-for-men",
  "title": "Trying to Conceive: How Men Can Handle the Stress (and Help)",
  "dek": "Trying is supposed to be the fun part. When it isn't, here's how to take care of her, yourself, and the two of you.",
  "description": "Trying to conceive stress for men: what dads can do while trying for a baby, how to support your partner, men's fertility basics, and when to see a doctor.",
  "stageId": "ttc",
  "image": "/images/blog/covers/trying-to-conceive-stress-for-men.jpg",
  "readTime": "4 min read",
  "faqs": [
    {
      "q": "How can men cope with the stress of trying to conceive?",
      "a": "Talk about it with your partner instead of keeping it in, keep the relationship about more than scheduling, find one person outside the relationship to talk to, and take care of your own health. If it's affecting your mood for weeks, talk to a professional."
    },
    {
      "q": "Can men be the reason a couple can't get pregnant?",
      "a": "Yes. Male factors play a part in a large share of couples' fertility problems, which is why both partners usually get evaluated. A semen analysis is a simple, common first test."
    },
    {
      "q": "When should we see a doctor about trying to conceive?",
      "a": "A common guideline is to see a doctor after 12 months of trying if she's under 35, or after 6 months if she's 35 or older, and sooner if either of you has a known health issue. Ask your own doctor what's right for you."
    },
    {
      "q": "What can a man do to improve his fertility?",
      "a": "General health habits help: not smoking, limiting alcohol, staying active, keeping a healthy weight, and getting good sleep. Talk to your doctor about any medications or supplements, and about getting checked."
    },
    {
      "q": "Is it normal for men to feel sad when trying to conceive takes a long time?",
      "a": "Yes. Many men feel sad, frustrated, guilty, or helpless during a long stretch of trying, even if they don't show it. Talking about it with your partner and someone you trust helps, and a counselor can help if it's weighing on you."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Related to our episode \"Trying should be the fun part, right?\" on The Dudela Podcast."
},
{
  "slug": "how-to-keep-your-marriage-strong-after-a-baby",
  "title": "How to Keep Your Marriage Strong After a Baby",
  "dek": "A baby changes your marriage. It doesn't have to break it. Here's what we've learned about staying a team through the first year.",
  "description": "How to keep your marriage strong after a baby: stop keeping score, talk daily, protect time together, split the load fairly, and get help when you need it.",
  "stageId": "6mo",
  "image": "/images/blog/covers/how-to-keep-your-marriage-strong-after-a-baby.jpg",
  "readTime": "4 min read",
  "faqs": [
    {
      "q": "Why is marriage so hard after having a baby?",
      "a": "Sleep loss, a huge new workload, physical recovery, and less time together all hit at once. Most couples argue more in the first year. It's common, and it usually gets better with clear communication and a fair split of the work."
    },
    {
      "q": "How can we stay connected as new parents?",
      "a": "Check in every day, even for ten minutes, protect small moments together, and plan regular time away from the baby once you're both ready. Talk about how you're doing, not just logistics."
    },
    {
      "q": "How do we stop fighting about who does more?",
      "a": "Stop keeping score. Make a list of the recurring jobs, split them clearly, and check in weekly about what's working. Talk about what each of you needs instead of who did more."
    },
    {
      "q": "When should we get couples counseling after a baby?",
      "a": "If you're stuck in the same fight, feel disconnected for weeks, or either of you is struggling with mood, a counselor can help. Getting help early is much easier than waiting."
    },
    {
      "q": "How soon after a baby should we go on a date?",
      "a": "Whenever you both feel ready. Some couples go out for an hour in the first month, others wait a few months. Start small, like a walk or a coffee while a grandparent watches the baby, and build from there."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Related to our episodes \"Why Every Parent Needs Time Away Together\" and \"Decide Who You're Going to Let Down\" on The Dudela Podcast."
},
{
  "slug": "first-year-with-twins",
  "title": "What the First Year With Twins Is Really Like (From a Twin Dad)",
  "dek": "Two of everything, half the sleep, and twice the love. John on the NICU, the nights, and what actually got us through.",
  "description": "What the first year with twins is really like: the NICU, feeding and sleep schedules, splitting the work, and survival tips from a dad of twins born at 34 weeks.",
  "stageId": "3mo",
  "image": "/images/blog/covers/first-year-with-twins.jpg",
  "readTime": "4 min read",
  "faqs": [
    {
      "q": "What is the hardest part of the first year with twins?",
      "a": "For most parents it's sleep and feeding. Two babies means twice the feeds and wake-ups, and many twins are born early, which can mean a NICU stay first. A shared plan and outside help make a huge difference."
    },
    {
      "q": "Should you keep twins on the same schedule?",
      "a": "Many twin parents find that feeding and putting both babies down at the same time is what makes it manageable. Ask your pediatrician, especially if your twins were premature or have different needs."
    },
    {
      "q": "How do you survive the NICU with twins?",
      "a": "Take it one day at a time, ask the nurses to teach you their care, take turns being there so one of you can rest, and accept help with meals and life at home."
    },
    {
      "q": "How can dads help most with twins?",
      "a": "Be fully hands on from day one. With twins there's no such thing as a helper. Own whole feeds if they take bottles, take night shifts, run the house, and make sure your partner gets real breaks."
    },
    {
      "q": "Are twins usually born early?",
      "a": "Twins are more likely than single babies to be born early, so it's smart to have your hospital bag, car seats, and leave plans ready sooner. Her care team will tell you what to expect for your pregnancy."
    },
    {
      "q": "How many diapers do twins use?",
      "a": "A lot. Newborns often go through around 8 to 12 diapers a day each, so twins can easily use 20 or more a day early on. Stock up before the birth."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "From John's own experience and our episode \"Surviving Twins: What the First Year Actually Looks Like\" on The Dudela Podcast."
},
{
  "slug": "how-new-dads-can-stay-fit",
  "title": "How New Dads Can Stay Fit With No Time",
  "dek": "You don't need an hour at the gym. You need a plan that fits around a newborn. Here's how to stay strong for the people who need you.",
  "description": "How new dads can stay fit with no time: short home workouts, walking with the stroller, sleep, food, and why your health is part of showing up for your family.",
  "stageId": "6mo",
  "image": "/images/blog/covers/how-new-dads-can-stay-fit.jpg",
  "readTime": "4 min read",
  "faqs": [
    {
      "q": "How can a new dad find time to work out?",
      "a": "Go short and frequent. Fifteen to twenty minutes at home during a nap, a walk with the stroller, or bodyweight exercises before work all count. Pick a consistent time and agree on it with your partner so it doesn't take away from her rest."
    },
    {
      "q": "What is a good workout for new dads?",
      "a": "Simple strength moves like squats, push-ups, lunges, rows, and carries, plus daily walking. Focus on consistency over intensity, and protect your back for all the lifting and carrying ahead."
    },
    {
      "q": "Is it selfish for a new dad to work out?",
      "a": "Not if you plan it together. Your health affects your patience, energy, and mood, which affects your family. Make sure your partner gets the same time for herself."
    },
    {
      "q": "How do I stop gaining weight after having a baby?",
      "a": "Sleep loss and stress make it easy to snack and skip workouts. Keep easy healthy food in the house, limit alcohol, walk every day, and fit in short workouts. Talk to your doctor if you have health concerns."
    },
    {
      "q": "Can I work out with my baby?",
      "a": "Yes, in safe ways. Stroller walks, carrying the baby in a carrier on walks, and floor exercises with the baby next to you during tummy time all work. Avoid anything that could put the baby at risk, and follow the carrier's safety instructions."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Related to our episode \"Deadlifts to Diapers: Your Dad Fitness Plan\" on The Dudela Podcast."
},
{
  "slug": "postpartum-depression-in-dads",
  "title": "Do Dads Get Postpartum Depression? The Signs and What to Do",
  "dek": "About 1 in 10 new dads go through it, and most of us tell ourselves it's nothing next to what she's carrying. Here's what to watch for and what to do.",
  "description": "Yes, dads get postpartum depression too. The signs to watch for in new fathers, why men miss them, and the first steps to take, with help from a perinatal counselor.",
  "stageId": "3mo",
  "image": "/images/blog/covers/postpartum-depression-in-dads.jpg",
  "readTime": "7 min read",
  "faqs": [
    { "q": "Can fathers get postpartum depression?", "a": "Yes. Roughly 1 in 10 new dads experience postpartum depression, and anxiety is common too. It can show up during the pregnancy or any time in the first year, and it often looks different in men than people expect." },
    { "q": "What are the signs of postpartum depression in dads?", "a": "Signs that last most days for two weeks or more: changes in sleep or appetite beyond what the baby explains, irritability or low mood, feeling numb, losing interest in things you used to enjoy, pulling away from friends, overworking, or drinking more than usual." },
    { "q": "What should a dad do if he thinks he has postpartum depression?", "a": "Tell someone first, your partner, a friend, or your doctor. Many therapists offer a free 15-minute consult, and a perinatal mental health certified (PMH-C) counselor is a good place to start. Postpartum Support International helps dads too: call or text 1-800-944-4773. In a crisis, call or text 988." },
    { "q": "How do I bring up therapy with my partner after a baby?", "a": "Start with what you've noticed and why you care, not with what's wrong with them. Something like: I've noticed you seem really worn down, and I want us both to be okay. Frame it as investing in your family, and offer to help find someone." }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Informed by our conversation with perinatal mental health counselor Jackie Laurenzi on The Dudela Podcast."
},
{
  "slug": "how-to-support-your-pregnant-wife",
  "title": "How to Support Your Pregnant Wife: What She Actually Needs From You",
  "dek": "She should not have to become your project manager to get through pregnancy. Here is how to take real weight off her day.",
  "description": "How to support your pregnant wife with practical help, better conversations, shared planning, and a clear plan for each trimester and the first days home.",
  "stageId": "12wk",
  "image": "/images/blog/covers/how-to-support-your-pregnant-wife.jpg",
  "readTime": "8 min read",
  "faqs": [
    {
      "q": "What does a pregnant wife need from her husband?",
      "a": "Ask what feels hardest, listen without dismissing it, and take ownership of recurring work such as meals, laundry, and shared planning. Learn about pregnancy yourself and respect her choices about appointments, comfort, and birth."
    },
    {
      "q": "How can I help my pregnant wife when she is exhausted?",
      "a": "Make rest possible by handling dinner, cleanup, errands, and care for older children. Offer specific help instead of another decision. If her exhaustion feels concerning or comes with other symptoms, help her contact her pregnancy care team."
    },
    {
      "q": "How do I support my pregnant wife emotionally?",
      "a": "Believe her experience, ask whether she wants listening or practical help, and follow through on what you agree to do. Avoid explaining her feelings away as hormones. Make room for excitement, worry, frustration, and mixed feelings."
    },
    {
      "q": "What should a dad do in the third trimester?",
      "a": "Confirm leave and transport plans, pack the hospital bag, discuss birth preferences, learn basic baby care, and arrange meals and practical support for recovery. Save the care team contact details and follow their instructions about when to call."
    }
  ],
  "date": "September 2026",
  "isoMonth": "2026-09",
  "source": "Dudela editorial guide, with related podcast listening and linked care guidance."
},
{
  "slug": "what-should-a-dad-do-during-labor",
  "title": "What Should a Dad Do During Labor? A First Time Dad's Guide",
  "dek": "You do not need a delivery room speech. You need to know her preferences, handle the practical stuff, and stay useful when the plan changes.",
  "description": "What should a dad do during labor? A practical guide to comfort, communication, hospital preparation, changing birth plans, and the first hours after birth.",
  "stageId": "hospital",
  "image": "/images/blog/covers/what-should-a-dad-do-during-labor.jpg",
  "readTime": "8 min read",
  "faqs": [
    {
      "q": "What is a dad’s role during labor?",
      "a": "Provide the support your partner wants, handle logistics, help communicate her preferences, and follow the care team’s guidance. Ask before touching or coaching her. Her comfort and choices should guide your support."
    },
    {
      "q": "What should a dad pack for the hospital?",
      "a": "Bring identification, a charger, a change of clothes, toiletries, your own snacks and water, and the contact details and paperwork your hospital requests. Check the hospital’s rules and use a shared checklist for your partner and baby."
    },
    {
      "q": "What should I say to my wife during labor?",
      "a": "Use brief, reassuring phrases such as “I am here” or “Do you want quiet or encouragement?” Avoid promising how soon birth will happen or telling her a medical decision is easy. Listen when she tells you what helps."
    },
    {
      "q": "How can a dad help during a C section?",
      "a": "Ask the team where you can be and what to expect. If you can stay with your partner, offer calm reassurance and keep her informed as the team advises. Afterward, help with practical tasks and follow her recovery instructions."
    },
    {
      "q": "What if I feel faint in the delivery room?",
      "a": "Tell a nurse or another member of the care team immediately and sit down safely. Do not try to push through it while holding your partner or baby. Let the team help you so you can return to supporting her."
    }
  ],
  "date": "September 2026",
  "isoMonth": "2026-09",
  "source": "Dudela editorial guide, with related podcast listening and linked care guidance."
},
{
  "slug": "first-time-dad-guide",
  "title": "First Time Dad Guide: 21 Things I Wish I Knew Before Becoming a Father",
  "dek": "The gear is the easy part. Here are the conversations, habits, and practical moves that deserve a place on your list before the baby arrives.",
  "description": "A first time dad guide with 21 practical lessons on pregnancy, labor, newborn care, money, sleep, your relationship, and finding support as a new father.",
  "stageId": "8wk",
  "image": "/images/blog/covers/first-time-dad-guide.jpg",
  "readTime": "10 min read",
  "faqs": [
    {
      "q": "How do I prepare to be a first time dad?",
      "a": "Start by supporting your partner, learning basic baby care, planning leave and household costs, and talking through birth and the first days home. Choose a few practical tasks each week rather than trying to learn everything at once."
    },
    {
      "q": "Is it normal to feel scared about becoming a father?",
      "a": "Many expecting dads feel both excited and scared. Talk to your partner or someone you trust. If worry, low mood, or anger is persistent or makes daily life hard, speak with a qualified health professional."
    },
    {
      "q": "What should a new dad do in the first week?",
      "a": "Share baby care, protect your partner’s recovery time, handle meals and household tasks, and keep track of follow up instructions together. Follow your baby’s feeding plan and safe sleep guidance, and ask the care team when you are unsure."
    },
    {
      "q": "How can a dad bond with a newborn?",
      "a": "Build familiarity through everyday care: holding your baby safely while awake, talking, changing diapers, soothing, and participating in feeding as appropriate. Connection may grow gradually through repetition."
    },
    {
      "q": "What does a first time dad actually need to buy?",
      "a": "Prioritize an appropriate car seat for travel, a safe infant sleep space, diapers, basic clothing, and feeding supplies suited to your plan. Confirm safety and suitability before buying. A long registry is not a requirement for being prepared."
    }
  ],
  "date": "September 2026",
  "isoMonth": "2026-09",
  "source": "Dudela editorial guide, with related podcast listening and linked care guidance."
},
  {
    slug: "cost-of-a-baby",
    title: "How Much Is a Baby Actually Going to Cost You",
    dek: "Not the vague \"it's expensive\" warning everyone gives you. Real numbers, the budget moves that actually matter, and where the Prep Kit goes deeper.",
    description: "Real dollar figures for new and expecting dads — what a baby actually costs in year one, and the handful of budget moves that save more than any registry gadget.",
    date: "September 2026",
    isoMonth: "2026-09",
    readTime: "6 min read",
    stageId: "third-tri",
    source: "Adapted from Episode 28, \"How Much is This Baby Really Going to Cost Me?\"",
    image: "/images/blog/covers/cost-of-a-baby.jpg",
    faqs: [
      {
        q: "How much does a baby actually cost in the first year?",
        a: "There's no single number -- it depends on where you live, your insurance, and whether childcare is part of the plan. But the real cost buckets are predictable: one-time gear before the baby arrives, then recurring diapers and wipes, feeding, childcare, and healthcare.",
      },
      {
        q: "What's the single biggest baby expense in year one?",
        a: "Childcare, if both parents are working and daycare is part of the plan -- it's often the biggest line item on the whole list, bigger than diapers, formula, and gear combined.",
      },
      {
        q: "What baby items are okay to buy secondhand?",
        a: "Almost anything the baby will outgrow in under six months -- clothes, the early-stage car seat, and the bassinet -- as long as it's within its expiration date and wasn't in a wreck.",
      },
    ],
  },
  {
    slug: "emotional-side-of-fatherhood",
    title: "The Emotional Side of Fatherhood Nobody Talks About",
    dek: "The 2am doubt spirals. Feeling useless in the room. The pressure to have it together when you don't. Here's what actually helped.",
    description: "What nobody warns new and expecting dads about — the emotional side of fatherhood, and the one habit that keeps a bad week from becoming a bad marriage.",
    date: "September 2026",
    isoMonth: "2026-09",
    readTime: "5 min read",
    stageId: "8wk",
    source: "Adapted from Episode 27, \"The Emotional Side of Fatherhood Nobody Talks About\"",
    image: "/images/blog/covers/emotional-side-of-fatherhood.jpg",
    faqs: [
      {
        q: "Is it normal to feel emotionally overwhelmed as a new dad?",
        a: "Yes. The 2am doubt spirals and the feeling of being useless in the room are common -- they mean you care about doing this right, not that something's wrong with you.",
      },
      {
        q: "What's a new dad's actual job in the first weeks?",
        a: "Not having the answers -- being steady. Handing her water before she asks, taking the baby so she can shower, being the person who doesn't need managing on top of everything else she's already managing.",
      },
      {
        q: "What actually helps with the emotional side of fatherhood?",
        a: "Naming it out loud -- to your partner or another dad -- before it turns into a short temper or a distance you can't explain. Saying the sentence is the whole move.",
      },
    ],
  },
  {
    slug: "sitback-method",
    title: "The SITBACK Method: How We Got Our Twins Sleeping Through the Night",
    dek: "The Taking Cara Babies sleep method, translated for dads. Six steps, no fluff, the one thing that actually worked for us out of the NICU.",
    description: "A dad's breakdown of the Taking Cara Babies SITBACK Method — the sleep method that got the Dudela twins sleeping through the night straight out of the NICU.",
    date: "September 2026",
    isoMonth: "2026-09",
    readTime: "5 min read",
    stageId: "sleep-regression",
    source: "Personal account — the Taking Cara Babies SITBACK Method, as used by John's family.",
    image: "/images/blog/covers/sitback-method.jpg",
    faqs: [
      {
        q: "What is the SITBACK Method?",
        a: "A gentle, step-by-step sleep method from Taking Cara Babies for when a baby stirs in the crib: Step back and pause, Increase the sound machine, Touch, Binky, Add rocking, Cuddles -- worked through in order, pausing between each to see if they settle.",
      },
      {
        q: "Is the SITBACK Method the same as cry-it-out?",
        a: "No. It's explicitly a gentle, gradual way to help a baby learn to self-soothe -- not a method for leaving a baby to cry alone.",
      },
      {
        q: "What age is the SITBACK Method for?",
        a: "It's not meant for babies under about 4 months old, since younger babies genuinely need more help settling. Check the program for exact age guidance for your situation.",
      },
    ],
  },
  {
    slug: "power-100-list",
    title: "The List That Changes How You See Your Life",
    dek: "A simple exercise from the book Wild Success — write down 100 things you're proud of, out loud, in the car. It sounds small. It isn't.",
    description: "A mindset exercise for dads adapted from Calvin Coyles' book Wild Success: build your own list of 100 things you're proud of, and what it reveals about where you actually feel alive.",
    date: "September 2026",
    isoMonth: "2026-09",
    readTime: "5 min read",
    stageId: "6mo",
    source: "Adapted from the \"Power 100\" exercise in Wild Success by Calvin Coyles.",
    image: "/images/blog/covers/power-100-list.jpg",
    faqs: [
      {
        q: "What is the \"Power 100\" exercise?",
        a: "An exercise from the book Wild Success by Calvin Coyles: say 100 things you're proud of, out loud -- not things you own or resume lines, but real moments, skills, decisions, and scars.",
      },
      {
        q: "Why say the list out loud instead of writing it down?",
        a: "Talking it out -- driving is ideal -- stops you from performing for an imaginary audience. The first 20 come fast, the next 30 get harder, and the last 20 surface things you'd forgotten you'd done.",
      },
      {
        q: "What's the point of the list?",
        a: "It's not a highlight reel -- it's proof. On the days fatherhood makes you feel like you're constantly failing, the list is evidence you've already done a hundred things worth being proud of.",
      },
    ],
  },
// For brands, not dads: stageId "brands" keeps these off the roadmap, out of
// dads' "Keep reading" links, and swaps the dad guide signup for /partners.
{
  "slug": "how-to-market-baby-products-to-dads",
  "title": "How do you market baby products to dads?",
  "dek": "Dads use the gear and have opinions about it. Here's how to talk to them without the tired jokes.",
  "description": "Show a dad who is good at it, put the ad where he already is, and tell him what the product does. A guide from two dads, with the research.",
  "stageId": "brands",
  "image": "/images/blog/covers/how-to-market-baby-products-to-dads.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "Do dads buy baby products?",
      "a": "Yes. Fathers spend about triple the time on child care that they did in 1965, so they use this gear every day and have opinions about it. Treat him as a customer, not as mom's helper."
    },
    {
      "q": "What should you avoid in ads aimed at dads?",
      "a": "Avoid the dad who can't do anything right. It tells the person you want to reach that your product isn't for him."
    },
    {
      "q": "Should ads for dads be funny?",
      "a": "They can be. Laugh at the situation, not at him. The ad should still make sense if you take the joke out."
    },
    {
      "q": "Where can a baby brand reach new dads?",
      "a": "Start with podcasts for dads, search results for the questions they ask, short video ads with a real dad in them, and childbirth classes."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Sources are linked in the post."
},
{
  "slug": "dad-ugc-video",
  "title": "What is a dad UGC video, and what should a brand pay for one?",
  "dek": "A real dad, your product, and a phone. Here's what you get, what it costs, and what to ask first.",
  "description": "A dad UGC video is a short clip of a real dad using your product, made for you to run as an ad. Most cost $150 to $300. Here's what to ask for.",
  "stageId": "brands",
  "image": "/images/blog/covers/dad-ugc-video.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "What does UGC stand for?",
      "a": "User-generated content. In advertising, it usually means a video made by a regular person instead of an ad agency."
    },
    {
      "q": "Does a UGC creator need a lot of followers?",
      "a": "No. You run the video from your own account, so your ad budget decides who sees it."
    },
    {
      "q": "How much does a UGC video cost?",
      "a": "Most single videos run about $150 to $300. The right to use one as a paid ad can add 20% to 40%, so ask if it's included."
    },
    {
      "q": "Do UGC ads need to say they're paid?",
      "a": "The FTC says a paid connection should be clear to the viewer. Put it on screen, and say it out loud when the video has sound."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Sources are linked in the post."
},
{
  "slug": "how-much-does-it-cost-to-sponsor-a-small-podcast",
  "title": "How much does it cost to sponsor a small podcast?",
  "dek": "Real prices, the math behind them, and what we charge.",
  "description": "Expect about $150 to $300 an episode on a small show, usually as a flat price. Here's how pricing works, with real examples and our own prices.",
  "stageId": "brands",
  "image": "/images/blog/covers/how-much-does-it-cost-to-sponsor-a-small-podcast.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "How much does it cost to sponsor a podcast episode?",
      "a": "On a small show, about $150 to $300 as a flat price. On a bigger show, about $25 to $40 for every 1,000 downloads when the host reads the ad."
    },
    {
      "q": "What does CPM mean in podcast ads?",
      "a": "It's the price you pay for every 1,000 downloads. A $25 CPM on a show with 10,000 downloads is $250."
    },
    {
      "q": "Is it worth sponsoring a podcast with under 1,000 downloads?",
      "a": "It can be, if nearly every listener could use your product and you get more than a short ad. If you only want reach, a bigger show is cheaper per person."
    },
    {
      "q": "How many episodes should you sponsor?",
      "a": "Three to six is a fair test. One episode can be quiet for reasons that have nothing to do with your product."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Sources are linked in the post."
},
{
  "slug": "how-to-sponsor-a-parenting-podcast",
  "title": "How do you sponsor a parenting podcast? What to ask before you pay",
  "dek": "Ten questions for any host, including us, plus how to run a small test first.",
  "description": "Pick a show your customer already listens to, ask 10 questions, and start with a small test. A checklist for baby and family brands, from two hosts.",
  "stageId": "brands",
  "image": "/images/blog/covers/how-to-sponsor-a-parenting-podcast.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "How do I contact a podcast about sponsoring it?",
      "a": "Look for a sponsor, partner, or advertise page on the show's website. If there isn't one, email the host. Say what you sell, why it fits their listeners, and what you'd like to try."
    },
    {
      "q": "What should a podcast sponsorship include?",
      "a": "At the least, an ad read by the host, a link in the show notes, and your own code or link. Bigger packages may add an interview, emails, social posts, or a video."
    },
    {
      "q": "How do you track a podcast sponsorship?",
      "a": "Use a code or link that only that show has. Also ask customers how they heard about you, since plenty of listeners will search for you instead of using the code."
    },
    {
      "q": "How long should a podcast sponsorship last?",
      "a": "Three to six episodes is a good first run. It gives listeners time to hear your name more than once, and it gives you enough to judge."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Sources are linked in the post."
},
{
  "slug": "podcasts-for-dads-that-take-sponsors",
  "title": "Which podcasts for dads take sponsors?",
  "dek": "Six shows, who each one is for, and how to reach them.",
  "description": "Six shows by or for dads that say they work with sponsors, who each one fits, and how to reach them. Checked December 30, 2026.",
  "stageId": "brands",
  "image": "/images/blog/covers/podcasts-for-dads-that-take-sponsors.jpg",
  "readTime": "5 min read",
  "faqs": [
    {
      "q": "What is a good podcast for reaching new dads?",
      "a": "Look for one made for expecting and first-time fathers, not dads in general. That's what we make at The Dudela Podcast. Listen to a few episodes to see if your product fits."
    },
    {
      "q": "Do dad podcasts only have male listeners?",
      "a": "No. The Autism Dad reports that 81% of its audience is women. Always ask a show who listens and how they know."
    },
    {
      "q": "How much do dad podcasts charge for ads?",
      "a": "Most don't post prices. Ours are $300 for one episode or $1,500 for six. For small shows in general, about $150 to $300 an episode is common."
    },
    {
      "q": "Can a small baby brand afford to sponsor a podcast?",
      "a": "Often, yes. Many small shows sell single episodes or short trial runs, so you can test one before you commit to more."
    }
  ],
  "date": "December 2026",
  "isoMonth": "2026-12",
  "source": "Sources are linked in the post."
}
];

export function getBlogPost(slug) {
  return blogPosts.find((p) => p.slug === slug) || null;
}

// Reader-facing groups for /blog and "Keep reading" links, in life order.
// Each roadmap stageId belongs to exactly one group.
export const blogGroups = [
  { id: "trying", label: "Trying to conceive", stages: ["ttc"] },
  { id: "pregnancy", label: "Pregnancy", stages: ["8wk", "12wk", "shower", "third-tri"] },
  { id: "birth", label: "Birth and the hospital", stages: ["hospital"] },
  { id: "first-weeks", label: "The first weeks home", stages: ["first-night", "sleep-regression"] },
  { id: "first-year", label: "The first year", stages: ["3mo", "return-work", "6mo", "first-birthday"] },
  { id: "brands", label: "For baby brands", stages: ["brands"] },
];

export function groupFor(post) {
  return blogGroups.find((g) => g.stages.includes(post.stageId)) || blogGroups[1];
}

// Up to `n` other posts to read next: same stage first, then same group,
// then the neighbouring groups, so every post links forward and back.
export function relatedPosts(slug, n = 3) {
  const post = getBlogPost(slug);
  if (!post) return [];
  const g = blogGroups.indexOf(groupFor(post));
  const rank = (p) => {
    if (p.stageId === post.stageId) return 0;
    const pg = blogGroups.indexOf(groupFor(p));
    return pg === g ? 1 : 1 + Math.abs(pg - g) + (pg < g ? 0.5 : 0);
  };
  return blogPosts
    .filter((p) => p.slug !== slug && (p.stageId === "brands") === (post.stageId === "brands"))
    .map((p, i) => ({ p, r: rank(p), i }))
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .slice(0, n)
    .map((x) => x.p);
}

// What readers see as the date. Posts from 2026 show just the year (the
// launch batch all landed in Dec 2026, and a wall of identical months read
// as noise). From January 2027 on, posts show month and year.
export function displayDate(post) {
  return post.isoMonth < "2027-01" ? post.isoMonth.slice(0, 4) : post.date;
}
