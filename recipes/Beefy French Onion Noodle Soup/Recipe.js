const recipeData = {"title":"Beefy French Onion Noodle Soup","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





base = 9;

h = new header(`Beefy French Onion Noodle Soup`,`Main`,`The flavorful broth in this comforting recipe will warm you up in seconds; the hearty beef will keep you full for hours.`);
	
i = new info('Cook Time', '1 hr');
	
i = new serving('Yield', 9, 'Cups');
	
i = new info('Derivative', 'Better Homes & Garden');
	
{let i = new ingredient('');
	i.add(2, ' cups fresh mushrooms<note-ref>, sliced</note-ref>');
	i.add(0.25, ' cup vegetable oil');
	i.add(3, ' cups onion<note-ref>, thinly sliced</note-ref>');
	i.add(285, 'g beef sirloin<note-ref>, fat trimmed, cut into thin strips</note-ref>');
	i.add('Salt and black pepper');
	i.add(1900, 'ml reduced-salt beef broth');
	i.add(1/3, ' cup dry white wine<note-ref>, optional</note-ref>');
	i.add(1, ' tbsp Worcestershire sauce');
	i.add(0.25, ' tsp ground black pepper');
	i.add(115, 'g very wide egg noodles<note-ref>, broken if long</note-ref>');
	i.add(6, ' slices french bread<note-ref>, optional, toasted</note-ref>');
	i.add(85, 'g Swiss / Gruyére / Jarlsberg cheese<note-ref>, shredded, optional</note-ref> ');

}

m = new method('');
	m.add('In a 5 - 5.5L Dutch oven or pot cook mushrooms in 1 tablespoon oil over medium-high heat until softened.');
	m.add('Add onion and an additional 1 tablespoon oil; cook and stir over medium heat until mushrooms and onions are lightly browned.'); 
	m.add('Reduce heat to low. Cook, covered, 10 minutes or until soft and golden, stirring if necessary. Remove from pan.');
	m.add('Sprinkle beef strips with salt and pepper. Heat remaining 2 tablespoons oil in Dutch oven over medium-high heat. Add beef, cook and stir until browned. Remove beef from pan and set aside.');
	m.add(' Stir in beef broth, wine, Worcestershire sauce and freshly ground black pepper and bring to a boil. Add noodles and onion mixture. Cook noodles, uncovered, according to package instructions, return meat to Dutch oven in the last 3 minutes of cooking.');
	m.add('Meanwhile, if desired, preheat broiler. Arrange toasted bread on a baking sheet and sprinkle with cheese. Broil 7.5 - 10cm from the heat for 1 minute or until cheese melts and turns light brown. Top each serving with a toasted bread slice.');
	
n = new notes();
	n.add('User Comments:');
		n.sub('I cooked the pasta separately so that it did not soak up all the "soup." Came out very nice.');
			n.sublist.setAttribute('class','quote');
	
n = new nutrition();
	n.serve = '1&frac12; cups';
	n.energy.cals = 275;
	n.protein.g = 18;
	n.fat.g = 12;	
	n.fatS.g = 2;
	n.chol.mg = 44;
	n.carbs.g = 24;
	n.sugar.g = 6;
	n.Fe.mg = 2;
	n.Na.mg = 664;
	n.K.mg = 455;
	n.Ca.mg = 42;
n.show();
	


