const recipeData = {"title":"Lunchbox Pizza Bread","version":"2.4.0","type":"Side","meal":["Side","Snack","Pizza","Loaf"],"style":[],"diet":["Nut Free"],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Lunchbox Pizza Bread`,`Side`);
	h.add('A quick to make pizza bread, made for tucking into lunchboxes or a great savoury snack for morning tea. It’s something I created as an economical alternative to pizza bread from Bakers’ Delight, a popular Australian bakery chain. Use store-bought pizza sauce and pre-shredded cheese for convenience (true to name!), and whatever toppings your heart desires.');
	h.add('Sour cream and olive oil keeps the crumb moist so it will stay fresh for 4 days in an airtight container.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','40 min');

i = new info('Rest Time','20 min');

i = new serving('Yield', 12, 'Slices');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Dry Ingredients:');
	i.add(300, 'g plain flour');
	i.add(1.5, ' tsp baking powder');
	i.add(0.5, ' tsp bi-carb soda','sifted, note 1');
	i.add(0.5, ' tsp cooking salt');

i = new ingredient('Wet Ingredients:');
	i.add(1, ' large egg','60g');
	i.add(250, 'ml milk','full or low fat');
	i.add(50, 'g sour cream');
	i.add(45, 'ml olive oil');

i = new ingredient('Batter:');
	i.add(100, 'g shredded cheese','note 2');

i = new ingredient('Toppings:');
	i.add(150, 'g shredded cheese','note 2');
	i.add(125, 'g pizza sauce','store bought or ' + lnk('Pizza Sauce','Homemade'));
	i.add(0.25, ' red onion','finely sliced');
	i.add(0.5, ' green capsicum','finely sliced');
	i.add(40, 'g kalamata olives','sliced');
	i.add(50, 'g pepperoni','sliced');

m = new method();
	m.add('Preheat oven to 180&deg;C. Spray a 23 x 33cm pan with oil and line with baking paper. <note-ref>Single sheet covering the long sides and base is enough. No need to cover the short sides.</note-ref>');
	
m = new method('Prepare the Batter:');
	m.add('Whisk the dry ingredients in a large bowl. In a seperate bowl, whisk together the wet ingredients until combined.');
	m.add('Pour wet ingredients into dry and mix with a rubber spatula until the flour is mostly mixed in. <note-ref>You should still see a bit of flour.</note-ref> Add cheese then stir until the flour fully mixes in. <note-ref>Some small lumps is fine, they will bake out.</note-ref>');
	m.add('Scrape the batter into the pan and evenly spread. Spread the surface with pizza ssauce. Sprinkle with cheese, then add a layer of onion, capsicum, olives then pepperoni.');

m = new method('Bake & Top:');
	m.add('Bake for 25 minutes uncovered. Cover with a baking tray<note-ref>, or foil</note-ref>, and bake for a further 15 minutes.');
	m.add('Let cool for 10 minutes in the pan, then use the paper overhang to lif out onto a cooling rack. Cool for a further 10 minutes before slicing to serve.');

n = new notes();
	n.add('Bi-carb soda can be substituted with an extra 1&frac12; teaspoons baking powder though the bread is not quite as soft and springy.');
	n.add('Any cheese that melts nicely and has flavour works best here. I use Devondale 3 cheese blend (mozzarella, colby, parmesan). Monterey Jack, cheddar, colby, pepper jack, tasty cheese will all work fine here.');
		n.write('Normally I am a stickler for shredding your own cheese but in the spirt of this recipe being a quick one, store bought shredded is fine.');
		n.write('Mozzarella is a little plain so if that’s all you’ve got add an extra &frac12; teaspoon of salt into your batter.');
	n.add('Ceramic & glass pans will work but add 3 minutes to the bake time and they will rise a smidge less as they do not conduct heat as quickly.');
	n.add('Keeps 4 days in an airtight container in the fridge, though best to eat at room temp. Freeze once cooked for up to 3 months. Unless it’s a really hot day, it will be fine in a lunchbox from morning until lunch as the meat is cooked. Otherwise, use an insulated lunchbox!');

n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 260;
	n.carbs.g = 19;
	n.protein.g = 10;
	n.fat.g = 16;
	n.sfat.g = 7;
	n.chol.mg = 46;
	n.Na.mg = 425;
	n.K.mg = 189;
	n.fibre.g = 1;
	n.sugar.g = 2;
	n.vitA.IU = 529;
	n.vitC.mg = 7;
	n.Ca.mg = 228;
	n.Fe.mg = 1;
n.show();


