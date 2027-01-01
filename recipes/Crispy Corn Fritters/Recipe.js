const recipeData = {"title":"Crispy Corn Fritters","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Crispy Corn Fritters`,`Side`,`Sweet pops of fresh corn on the inside, very crispy on the outside. These heavenly fritters are light on batter, heavy on the corn - just the way they should be! Makes a lovely meal for 2 with a leafy green salad on the side, or a starter for 4.`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 9, 'Fritters');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(35, 'g plain flour');
	i.add(40, 'g cornstarch');
	i.add(0.25, ' tsp bicarb soda');
	i.add(1, ' egg');
	i.add(2, ' tbsp milk');
	i.add(2, ' cups fresh corn kernels<note-ref>, raw (2 cobs), note 1');
	i.add(50, 'g parmesan<note-ref>, finely grated');
	i.add(0.75, ' cup green onions<note-ref>, sliced');
	i.add(0.5, ' cup coriander / cilantro<note-ref>, roughly chopped, sub more green onion');

i = new ingredient('To Serve:');
	i.add(`${lnk('Avocado Sauce')}`);
	i.add('Sour Cream');
	i.add(`Ketchup`,`don't judge until you've tried it!`);

m = new method('');
m.add('Preheat oven to 120&deg;C and set a wire rack on a baking tray.');
m.add('Place flour, cornflour and bicarb soda in a bowl, mix to combine.');
m.add('Add egg and milk, mix until incorporated.<note-ref> Batter will be lumpy and thick.');
m.add('Add corn, parmesan, green onions and coriander. Mix until all the corn is evenly coated in batter.');
m.add('Add enough oil into the skillet so it just covers the base. Heat over medium high heat.');
m.add('Spray the underside of a spatula with oil.<note-ref> So batter won’t stick when you flatten.');
m.add('Place &frac14; cup batter into skillet (ice cream scooper with lever is handy), then flatten to 1cm thick. Repeat with 2-3 more, but don’t crowd the skillet.');
m.add('Cook 3 minutes until deep golden and crisp, then flip and cook the other side for 2-3 minutes.');
m.add('Transfer to rack and keep warm in oven. Repeat with remaining fritters, using more oil as necessary. Serve with sauce of choice for dunking!');

n = new notes();
n.add('Fresh corn is best for both flavour and crispiness. For canned corn, drain then do everything you can to dry those corn kernels as best you can (I have resorted to spread out on tray and 5 minutes in the oven). Same for frozen (thaw then dry).');

n = new nutrition();
n.energy = '141cal';
n.protein.v = '4g';
n.fat.v = '9g';
n.sfat.v = '6g';
n.chol.v = '22mg';
n.carbs.v = '13g';
n.sugar.v = '3g';
n.fibre.v = '1g';
n.Fe.v = '1mg';
n.Na.v = '135mg';
n.K.v = '132mg';
n.Ca.v = '79mg';
n.vitA.v = '223IU';
n.vitC.v = '4mg';
n.show();



