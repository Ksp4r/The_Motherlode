const recipeData = {"title":"Mushroom Soup","version":"2.3.1","type":"Main","meal":["Main","Soup"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Mushrooms","Cream"],"keyword":[]}

//Version 2.3.1






h = new header(`Mushroom Soup`,`Main`);
	h.add('This is a magnificent yet easy, creamy Mushroom Soup where you’ll enjoy intense mushroom flavour with every mouthful! Forget whole mushrooms bits floating in a wan broth. Blending the soup releases all the gorgeous, earthy flavour locked up in the mushrooms into every luscious, creamy bite.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(30, 'g unsalted butter');
	i.add(1, ' onion');
	i.add(2, ' cloves garlic');
	i.add(400, 'g white mushrooms');
	i.add(200, 'g Swiss brown / cremini mushrooms');
	i.add(800, 'ml vegetable stock', 'extra points for ' + lnk('Homemade Vegetable Stock','Homemade Stock') + ', or chicken stock');
	i.add(0.25, ' tsp cooking salt');
	i.add(0.125, ' tsp black pepper');
	i.add(200, 'ml crème fraiche','or cream, note 3');
	
i = new ingredient('To Serve / Garnish:');
	i.add('Croutons','note 4');
	i.add('Cream or extra virgin olive oil','for drizzling');
	i.add('Parsley','roughly chopped, or chervil or thyme leaves');
	i.add('Bread','for dunking');

m = new method();
	m.add('Cut mushrooms into 4 slices, then dice into 3 - 4. Melt butter in a large pot over medium high heat. Add onion and garlic and cook for 3 minutes until softened, but not golden.');
	m.add('Add mushrooms and cook for 10 minutes, stirring regularly. <note-ref>Do not try to brown as the pot is too crowded, but we don’t need the colour.</note-ref>');
	m.add('Add vegetable stock, salt and pepper and bring to a boil. Lower heat to medium and simmer gently for 15 minutes uncovered.');
	m.add('Stir in crème fraiche and simmer for a further 5 minutes.');
	m.add('Transfer to a blender, <note-ref>in batches, if necessary,</note-ref> remove the cap from the feeding hole in the lid and cover with a folded tea towel. <note-ref>Note 5.</note-ref> Blend until completely smooth.');
	m.add('Return to pot, simmer for a minute or 2 until bubbles largely subsude and soup becomes hot.');
	m.add('Ladle into bowels. Garnish with a drizzle of extra virgin olive oil or cream, croutons and parsley or chervil. Don’t forget the bread!');

n = new notes();
	n.add('I like to use a combination of mushrooms to balance flavour with colour. Swiss Brown/Cremini mushrooms have more mushroomy flavour but make the soup browner, whereas standard white mushrooms keep the soup more pale. You could just use all of either. Even all white mushrooms is still fabulously mushroomy, and soup will be even more pale!');
	n.add('The better the stock, the better the soup flavour! It’s really worth making your own vegetable stock, yielding very high returns for minimal effort and clean up.');
		n.write('Chicken stock will also work wonderfully here if you’re happy to introduce meat into the dish – homemade stock of course is best!');
	n.add('Crème fraiche is a form of soured cream. It tastes like something in between sour cream and regular pouring cream, and is lightly tangy. It’s also thicker than pouring cream and can be dolloped. It lends a lovely subtle freshness to the soup thanks to the mild acidity. Creme fraiche can be hard to find and is somewhat pricey. Regular pouring cream is perfectly good in it’s place and no less delicious!');
	n.add('To make the croutons:');
		n.sub('Cut any bread into 7.5mm cubes. Toss in a little olive oil to coat and sprinkle with salt.');
		n.sub('Bake at 180&deg;C for 10 minutes, tossing halfway, until golden and crunchy.');
		n.sub('Cool fully on the tray before using.');
	n.add('Removing the feeding cap allows the heat to escape and prevents a hot soup explosion! If you blend hot soup with a tight seal, the lid will blow off and send hot soup all over you and the kitchen.');
	n.add('Soup will keep for 4 - 5 days in the fridge, or 3 months in the freezer.');

n = new nutrition();
	n.energy.cals = 264;
	n.carbs.g = 12;
	n.protein.g = 6;
	n.fat.g = 23;
	n.sfat.g = 14;
	n.chol.mg = 77;
	n.Na.mg = 790;
	n.K.mg = 559;
	n.fibre.g = 2;
	n.sugar.g = 6;
	n.vitA.IU = 1251;
	n.vitC.mg = 6;
	n.Ca.mg = 45;
	n.Fe.mg = 1;
n.show();


