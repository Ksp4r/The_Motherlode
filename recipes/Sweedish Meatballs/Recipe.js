const recipeData = {"title":"Sweedish Meatballs","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Nut Free"],"hero":["Beef Mince","Pork Mince"],"keyword":[]}

//Version 2.3.1






h = new header(`Sweedish Meatballs`,`Main`);
	h.add('Juicy meatballs smothered in a beautiful creamy gravy, with a hint of spicing that Swedish Meatballs are known for. Made extra soft and extra tasty by soaking fresh bread in grated onion – tried and tested technique used in my most of my meatball recipes, highly approved by readers!');

i = new info('Prep Time','20 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 5, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Meatballs:');
	i.add(2, ' slices white bread','crusts removed, cubed small, note 1');
	i.add(1, ' brown / white / yellow onion','grated');
	i.add(300, 'g beef mince');
	i.add(300, 'g pork mince','or more beef, note 2');
	i.add(1, ' egg');
	i.add(0.25, ' tsp freshly grated nutmeg');
	i.add(0.25, ' allspice powder','note 3');
	i.add(0.25, ' tsp black pepper');
	i.add(0.75, ' tsp salt');
	i.add(1, ' tbsp oil');
	
i = new ingredient('Gravy:');
	i.add(40, 'g unsalted butter');
	i.add(30, 'g flour');
	i.add(500, 'ml beef broth','salt reduced, or chicken');
	i.add(125, 'ml thickened cream','note 4');

m = new method('Mix:');
	m.add('Scrape onion and juices into a bowl. Add the bread and mix well. <note-ref>Onion juice should make the bread soggy. If not, add a tiny splash of milk.</note-ref> Set aside to soak for 1 minute.');
	m.add('Add the remaining meatball ingredients, except oil, and mix well. Measure out a heaped tablespoon or ice cream scoop and dollop onto work surface. Repeat with remaining mixture to form 25 - 30 meatballs, then roll into shape.');

m = new method('Brown the Meatballs:');
	m.add('Heat the oil in a skillet over medium high heat. Add half the meatballs and brown all over for 3 minutes. <note-ref>Should still be raw inside.</note-ref> Romve onto plate and brown the remaining batch. Reduce heat to medium. <note-ref>If there is a lot of remaining oil, pour off the excess and discard.</note-ref>');

m = new method('Make the Gravy & Cook:');
	m.add('Add the butter to the skillet and melt. Add flour, stir in and cook for 1 minute.');
	m.add('While mixing, add about &frac14; of the beef broth. <note-ref>It will thicken quickly.</note-ref> Gradually add the remaining broth, stirring as you go. <note-ref>Switch to a whisk if required to remove lumps.</note-ref>');
	m.add('When the liquid is simmering, add the meatballs with any juices in the plate. Turn up the heat slightly to keep it at a rapid simmer and cook for 8 - 10 minutes until the liquid thickens into a thin gravy, stirring occasionally.');
	m.add('Add the cream and simmer for a further 2 minutes. Remove from heat.');
	m.add('Serve over mashed potatoes. <note-ref>Try ' + lnk('Creamy Mashed Cauliflower') + ' for a low carb option.</note-ref> For a truly authentic experience, add a dollop of lingonberry jam on the side!');

n = new notes();
	n.add('Plain white sandwich bread is best, but wholemeal is also fine. If you use one with grains or seeds, you’ll end up with seeds in the meatballs.');
		n.write('Make your own ' + lnk('Emergency No Yeast Bread') + '. This works great with meatballs, and this simple ' + lnk('Artisan Bread') + ' also works great!');
	n.add('A mix of pork and beef is part of the authentic flavour of Swedish Meatballs, and pork makes the meatballs extra soft and juicy. But you can use all beef or all pork. You could also make this with chicken or turkey!');
	n.add('Allspice smells like cloves. It’s a particular type of spice sold in everyday grocery stores, costs no more than usual spices. Substitute with Mixed Spice, or equal parts nutmeg, cinnamon and cloves.');
	n.add('The jury is out on whether it should be made with sour cream or normal cream. Most recipes tend to use cream. If you like the slight tang from sour cream, go ahead!');
		n.write('Yogurt can also be used, as well as reduced fat and pouring cream. The gravy might need an extra minute or two to thicken, and obviously won’t have as rich a mouthfeel (because it’s lower fat). But still a creamy texture to the gravy – it will still look the same!');
		
n = new nutrition();
	n.serve = 289;
	n.energy.cals = 475;
	n.carbs.g = 11;
	n.protein.g = 28;
	n.fat.g = 1;
	n.sfat.g = 16;
	n.chol.mg = 163;
	n.Na.mg = 727;
	n.K.mg = 645;
	n.fibre.g = 1;
	n.sugar.g = 2;
	n.vitA.IU = 597;
	n.vitC.mg = 2;
	n.Ca.mg = 65;
	n.Fe.mg = 3;
n.show();


