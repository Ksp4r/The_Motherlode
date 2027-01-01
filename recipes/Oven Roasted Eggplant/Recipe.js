const recipeData = {"title":"Oven Roasted Eggplant","version":"2.3.1","type":"Side","meal":["Side","Method"],"style":[],"diet":["Vegetarian","Vegan","Gluten Free","Nut Free","Lactose Free"],"hero":["Eggplant"],"keyword":[]}

//Version 2.3.1






h = new header(`Oven Roasted Eggplant`,`Side`);
	h.add('This is a recipe for how to roast eggplant in the oven so each piece is plump and juicy on the inside, and beautifully caramelised on the outside. As oposed to a mushy mess, or shrivelled up and dismal! The key is: large pieces and high oven temp.');
	h.add('Eggplant is actually really bland when raw, but it completely transforms when roasted. You donít need anything more than salt and pepper, but Iíve added some suggestions!');

i = new info('Prep Time', '5 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(700, 'g eggplant','~2 medium, cubed 3cm');
	i.add(3, ' tbsp olive oil');
	i.add(0.5, ' tap cooking salt','or &frac14; tsp table salt');
	i.add(0.5, ' tsp black pepper');

i = new ingredient('Finishing Options:');
	i.add(1, ' tsp fresh thyme leaves','Nagiís favourite');
	i.add(1, ' drizzle of fresh lemon juice');
	i.add('Parsley / Chives / Green onion','touch of freshness / colour, not much flavour');
	i.add('Tiny drizzle of balsamic vinegar / balsamic glaze','pop of tartness is terrific!');
	i.add(1, ' dollop yoghurt','creamy yoghurt pairs really well');
	
m = new method();
	m.add('Preheat the oven to 240&deg;C. Line a tray with baking paper. <note-ref>Optional. Reccomended for first-timers so you donít lose the caramelised surface.</note-ref>');
	m.add('Place eggplant in a large bowl and drizzle with oil, salt and pepper. Toss well.');
	m.add('Spread eggplant on the tray, roast for 20 minutes. Turn and roast for a further 10 minutes. <note-refr>Edges should be caramelised, soft inside, but not shrivelled up and dismal.</note-ref>');
	m.add('Serve plain or consider a finishing option.');

n = new notes();
	n.add('Select eggplants that are firm but have a bit of give, and feel heavy for their size. Light eggplants are often dried out inside.');
	n.add('If youíre bothered by eggplant skin (which I am not - I donít find it at all chewy), peel ‚Äúzebra stripes‚Äù down the eggplant. If you donít leave at least some skin on, then the eggplant cubes are prone to collapsing and turning into mush - you need some skin to hold it together.');
		n.active.append(helper('Eggplant Zebra Stripe.webp','image'));
	n.add('In the past, the standard preparation method for eggplant included salting the eggplant to remove bitterness. Eggplants of today haave largely had the bitterness bred out of them so unless you have a very old, very large one, you shouldnít have this problem. I never have.');
		n.write('However, if you canít get your head around cooking eggplant without salting it, hereís how:');
			n.sub('sprinkle the cubed eggplant with 1 tsp salt, toss, leave in colander for 30 minutes.');
			n.sub('Rinse then thoroughly pat dry, toss with oil and pepper (NO SALT), roast per recipe.');


