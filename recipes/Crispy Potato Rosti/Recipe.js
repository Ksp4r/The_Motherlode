const recipeData = {"title":"Crispy Potato Rosti","version":"2.4.0","type":"Side","meal":["Side"],"style":["Swiss"],"diet":["Gluten Free","Vegetarian","Nut Free"],"hero":["Potato"],"keyword":["Fast","simple"]}

//Version 2.4.0






h = new header(`Crispy Potato Rosti`,`Side`);
	h.add('If you want crispy and deep golden instead instead of burnt, don’t skimp on the fat. If you want ultimate flavour, use clarified butter or ghee instead of butter or oil - buy it, or ' + lnk('Clarified Butter','Make Your Own') + ' (it’s super easy).');
	h.add('And if you want ultra ultra crispy, make small thin ones instead - they are literally potato crisp crispy!');
	h.add('This recipe would probably serve 6 normal people, but in my family it serves 4. Makes 1 giant rosti about 2cm thick, or 10 - 12 small rostis.');

i = new info('Style','Swiss');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','25 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(1000, 'g Sebago potatoes','skin on weight, note 1');
	i.add(0.75, ' tsp cooking salt','or &frac12; tsp table salt');
	i.add(0.5, ' tsp finely ground black pepper');
	i.add(15, 'g ','or normal butter, melted, note 2');
	i.add(60, 'g ' + lnk('Clarified Butter','Clarified Butter / ghee'),'to cook, ntoe 2');

m = new method();
	m.add('Peel then grate the potatoes using a box grater, trying to get nice long strands if you can.');
	m.add('Grab handfuls of potato and squeeze out excess liquid, then place in bowl.<note-ref> This helps make the potato crispier, otherwise all that water has to steam out in the pan.</note-ref>');
	m.add('Add butter, salt and pepper then toss. <note-ref>Don’t worry if your potatoes go brown/red-ish - it’s still safe to eat, and turns white again when cooked.</note-ref>');
	
m = new method('For Large Rosti:')
	m.add('Melt half the clarified butter in a 26cm non-stick pan or skillet over medium low heat. <note-ref>Shallow non-stick pan with sloped sides is best for easy rosti removal.</note-ref>');
	m.add('Place the potato in pan, but do not pack down. Use rubber spatula to tidy the edges, then lightly pat down to even the surface. Cook 12 minutes until underside is very golden and crispy, lifting edge with rubber spatula to check. <note-ref>If by 8 minutes it is not going golden, increase heat.</note-ref>');
	m.add('Cover pan with a round wooden board with a handle. <note-ref>Or anything similar with a handle, Note 3.</note-ref> Holding the handle of the board, flip quickly - and with confidence! <note-ref>If you didn’t use a non stick pan, slide the rubber spatular underneath all the way to the middle and run it around, to be 100% sure nothing is stuck before attempting flip.</note-ref>');
	m.add('Melt the remaining clarified butter in the pan, then slide the rosti back in and cook for 12 minutes until golden crispy, and there is no resistance when a knife is inserted into the middle.');
	m.add('Slide onto cutting board, cut into wedges and serve immediately!');
	
m = new method('For Small Rosti:');
	m.add('Melt 25g of clarified butter in a non-stick pan or skillet over medium heat. <note-ref>Shallow non-stick pan with sloped sides is best for easy rosti removal.</note-ref>', 4);
	m.add('Place potato in rounds in a skillet, around 8cm wide, 1.5 - 2cm thick, without patting down. Cook 5 minutes until deep golden and crispy, flip, and cook another 5 minutes until done. Repeat in batches until finished.');
	
m = new method('If not Serving Immediately:');
	m.add('Transfer to a rack set oven tray in a 120&deg;C oven until ready to serve.', 1);

n = new notes();
	n.add('Rosti works very well with either waxy or starchy potatoes. Floury potatoes go a bit more fluffy inside (like mashed potato) whereas waxy goes soft but still holds those lovely strands. Both go crispy - waxy is probably a touch crispier. There’s no definitive rule about what types of potatoes are best, so if you want to hedge your bets as I do, use a good all-rounder or leaning slightly towards floury (Sebago - the common dirt brushed potatoes)');
	n.add('Clarified butter / ghee is butter with water and milk solids removed so it has a more intense butter flavour, higher smoke point and will make things crispier. Sold in jars labelled "ghee" in the Indian section of large supermarkets (Coles/Woolies) and cheaper at Indian stores. Or make your own - it’s super easy and cheaper, lasts for months in the pantry and you will use it to pan fry and roast everything!');
		n.write('Substitutions:')
			n.sub('To mix into potato: normal melted butter (just a touch helps disperse salt and pepper better, plus touch of extra flavour)');
			n.sub('To cook: 15g butter + 1 tbsp vegetable oil per side.');
	n.add('The ideal flipping method is using a round wooden board with a handle. Hold the handle when you flip - you will have much more control than trying to flip with a plate where you can only keep your hand on the base of the plate. A wooden board with a handle will also work, but be sure to position the rosti closer to the handle so you have more control when you flip.');
		n.write('Alternatively, use a rectangle board or large flat plate and rope in a helper. With 4 hands, it’s much easier!')
	n.add('Reheating:');
		n.sub('Small rosti: on a rack over a tray in a 200&deg;C oven for 7 minutes.');
		n.sub('Large rosti: same temp and rack method for about 10 minutes.');
		n.write('Small rostis reheat with more crispiness.');

n = new nutrition();
	n.energy.cals = 339;
	n.carbs.g = 40;
	n.protein.g = 5;
	n.fat.g = 19;
	n.sfat.g = 12;
	n.chol.mg = 48;
	n.Na.mg = 450;
	n.K.mg = 955;
	n.fibre.g = 5;
	n.sugar.g = 2;
	n.vitC.mg = 45;
	n.Ca.mg = 27;
	n.Fe.mg = 2;
n.show();


