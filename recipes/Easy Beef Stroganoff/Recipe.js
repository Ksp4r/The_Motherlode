const recipeData = {"title":"Easy Beef Stroganoff","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Easy Beef Stroganoff`,`Main`,`Serve this easy Beef Stroganoff sauce recipe over hot noodles for a quick comfort food dinner. It tastes just like traditional beef stroganoff, but comes together in a flash thanks to beef bouillon and thinly-sliced sirloin steak.`);
	
i = new info('Prep Time', '20 min');
	
i = new info('Cook Time', '10 min');
	
i = new serving('Yield', 4, 'Serves');
	
i = new info('Derivative','Better Homes & Gardens');
	
i = new ingredient('');
	i.add(340, 'g boneless beef surloin steak<note-ref>, fat trimmed</note-ref>');
	i.add(510, 'g sour cream');
	i.add(2, ' tbsp plain flour');
	i.add(0.5, ' cup water');
	i.add(2, ' tsp beef buillon granules');
	i.add(0.25, ' tsp black pepper');
	i.add(2, ' cups fresh mushrooms<note-ref>, sliced</note-ref>');
	i.add(1, ' medium onion<note-ref>, chopped</note-ref>');
	i.add(1, ' clove garlic<note-ref>, minced</note-ref>');
	i.add(28, 'g butter');
	i.add(2, ' cups cooked noodles<note-ref>, hot</note-ref>');
	
m = new method('');
	m.add('Thinly slice meat across the grain into bite-size strips. <note-ref>If desired, partially freeze beef for easier slicing.</note-ref> In a small bowl stir together sour cream and flour. Stir in water, bouillon granules, and pepper; set aside.');
	m.add('Heat butter in a large skillet over medium high heat. Cook and stir the meat, mushrooms, onion, and garlic for 5 minutes or until desired doneness. Drain off the fat.');
	m.add('Stir sour cream mixture into the skillet. Cook and stir until thickened and bubbly. Cook and stir for 1 minute more. Serve over noodles.');
	
n = new notes();
	n.add('User Comments:');
		n.sub('This has been one of my family’s favorite meals for decades.I substitute beef broth for the water and boullion granules, if I am out.');
		n.sub('I think it’s much better using a can of beef broth rather than the beef bouillon, try it.');
		n.sub(' I followed the recipe almost exactly...just skipped the garlic (I was out), seasoned the sirloin with a little salt, and added the tiniest bit of Kitchen Bouquet at the end. SO good!');
			n.sublist.setAttribute('class','quote');
	


