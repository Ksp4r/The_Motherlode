const recipeData = {"title":"Slow cooked Beef Cheeks","version":"3.0.0","type":"Main","meal":["Main"],"style":["Italian"],"diet":[],"hero":["Beef Cheeks"],"keyword":["Slow Cooker"]}

//Version 3.0.0






{let h = new header(`Slow cooked Beef Cheeks`);
	h.add(`These slow cooked beef cheeks are so meltingly tender that you can eat them with a spoon. And the sauce is so flavourful you'll want to drink it out of a cup! This recipe makes enough to serve 6 people, made with 6 small beef cheeks (or share 4 large ones).`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','15 min');}

{let i = new info('Cook Time','3 hr 30 min');}

{let s = new serving('Yield', 6, 'Serves');}

{let i = new info('Derivative',`RecipeTin Eats`);}

{let i = new ingredient('To Prep:');
	i.add(1500, 'g beef cheeks');
	i.add(1, ' tsp salt');
	i.add(1, ' tsp black pepper');
	i.add(2, ' tbsp olive oil');
	i.add(1, ' tbsp olive oil','separated');
	i.add(4, ' cloves garlic','minced');
	i.add(1, ' cup onion','white / brown / yellow, roughly diced');
	i.add(1, ' cup celery','roughly diced');
	i.add(3/4, ' cup carrot','roughly diced');
i = new ingredient('To Cook:');
	i.add(6, ' stems fresh thyme',`or ${measure(1.5, 'i')} tsp dried`);
	i.add(4, ' dried bay leaves',`or ${measure(3, 'i')} fresh`);
	i.add(250, 'ml beef stock','or broth');
	i.add(500, 'ml red wine', 'full bodied');
	i.add('Salt and black pepper','to taste');
}

{let m = new method('Preparation:');
	m.add(`Take the beef cheeks and cut of any large, fatty membrane. Pat dry and season all over with salt and pepper.`);
	m.add(`Heat ${measure(2, 'i')} tbsp of olive oil in a lrage, heavy-based pot over high heat. Sear half the beef cheeks on each side until nicely browned. Remove onto a place and repeat with the remaining cheeks.`);
	m.add(`Turn heat down to medium-high and heat the remaining olive oil. Add the garlic and onion and sauté for 3 minutes until the onion becomes translucent.`);
	m.add(`Add the celery and carrots and sauté for a further 3 minutes.`);
	m.add(`Proceed with the directions of your chosen cooking method below.`);
m = new method('Slow Cooker:');
	m.add(`Pour the onion mixture into the slow cooker and place the beef cheeks on top.`);
	m.add(`Pour the wine into the pot and heat on high. Simmer for 1 minute and scrape the brown bits off the bottom to mix in with the wine.`);
	m.add(`Pour the wine into the slow cooker, along with the remaining ingredients, starting with a pinch of salt and pepper.`);
	m.add(`For 250g beef cheeks, cook on low for 8 hours, or high for 6 hours. For 350g beef cheeks, cook on low for 10 - 12 hours, or high for 8 hours.`);
	m.add(`Remove the beef cheeks from the slow cooker and discard the thyme stems and bay leaves.`);
	m.add(`Simmer on medium heat for 10 minutes until the sauce turns darker brown and reduces by about ${frac(1,4)} to ${frac(1,3)}, to a gravy consistency. Remove from heat and add salt and pepper to taste.`);
	m.add(`Return the beef cheeks to the sauce, cover and keep warm until ready to serve.`);
m = new method('Preasure Cooker:');
	m.add(`Follow the slow cooker directions, but cook on high in the preasure cooker for 1 hour for small cheeks.`);
m = new method('Stove / Oven:');
	m.add(`Pour the wine into the pot with the onion mixture and stir to scrape the brown bits off the bottom. Bring to a simmer for 1 minute.`);
	m.add(`Add the remaining ingredients, starting with a pinch of salt and pepper, then place the lid on.`);
	m.add(`Simmmer on medium-low for 2 - 2${frac(1,2)} hours until the cheeks are very tender, <note-ref>turn at least once during cooking</note-ref>, or cook in a 160&deg;C oven for 3 - 3${frac(1,2)} hours.`);
	m.add(`Remove the beef cheeks from the liquid and discard the thyme stems and bay leaves.`);
	m.add(`Use a handheld stick blender to puree the liquid into a smooth sauce. <note-ref>It will change from a dark brown to lighter colour.</note-ref>`);
	m.add(`Simmer on medium heat for 3 - 5 minutes until the sauce turns darker brown and reduces by about ${frac(1,4)} to ${frac(1,3)}, to a gravy consistency. Remove from heat and add salt and pepper to taste.`);
	m.add(`Return the beef cheeks to the sauce, cover and keep warm until ready to serve.`);
m = new method('To Serve:');
	m.add(`Serve beef cheeks on ${lnk('Paris Mash')} or ${lnk('Creamy Mashed Cauliflower')}, drizzle with a generous ammount of sauce and garnish with finely chopped parsley, if desired.`);
}

{let n = new notes();
	n.add(`If you can't find beef cheeks, substitute with any other cut of beef suitable for slow cooking. Boneless beef short ribs is ideal! Cut them into 250g pieces.`);
	n.add(`Leftovers will keep in the freezer for 3 months. Turn leftovers into a quick ${lnk('Beef Cheek Ragu Pasta')} to toss through pasta or make a ${lnk('Beef & Mushroom Pie','Beef Cheek Pie!')}`);
}

{let n = new nutrition();
	n.serve = '389g';
	n.energy.cals = 586;
	n.carbs.g = 6;
	n.protein.g = 49;
	n.fat.g = 33;
	n.sfat.g = 12;
	n.chol.mg = 148;
	n.Na.mg = 2195;
	n.K.mg = 1143;
	n.fibre.g = 1;
	n.sugar.g = 2;
	n.vitA.IU = 1698;
	n.vitC.mg = 3;
	n.Ca.mg = 41;
	n.Fe.mg = 6;
	n.show();
}


