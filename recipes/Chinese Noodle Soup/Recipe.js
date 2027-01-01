const recipeData = {"title":"Chinese Noodle Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chinese Noodle Soup`,`Main`,`A simple, delicious Chinese noodle soup with a broth that youíd swear came from your favourite Chinese restaurant!  This is a midweek version so itís made with store bought soup broth rather than a made from scratch broth. Iíve kept the toppings very simple because this recipe is more about the broth than the toppings. You can add any toppings you want.`);
	 
i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Broth:');
	i.add(1500, 'ml chicken stock/broth<note-ref>, low sodium, note 1');
	i.add(4, ' cloves garlic<note-ref>, smashed, note 2');
	i.add(3, 'cm ginger piece<note-ref>, cut in 3, optional but highly recommended');
	i.add(3, ' tbsp light soy sauce<note-ref>, note 3');
	i.add(4, ' tsp sugar<note-ref>, any type');
	i.add(3, ' tbsp Shaoxing wine');
	i.add(1, ' tsp sesame oil<note-ref>, optional, toasted, note 5');

i = new ingredient('Toppings and Noodles:');
	i.add(360, 'g fresh egg noodles<note-ref>, note 6');
	i.add(4, ' large bok choy <note-ref>, or other blanchable vegetables of choice, note 7');
	i.add(2, ' cups cooked chicken<note-ref>, shredded');
	i.add(2, ' scallions/shallots<note-ref>, optional, green part only, finely sliced');

m = new method('');
	m.add('Place Broth ingredients in a saucepan over high heat. Place lid on, bring to simmer then reduce to medium and simmer for 8-10 minutes to allow the flavours to infuse.');
	m.add('Meanwhile, cook noodles according to packet directions.');
	m.add('Cut bok choys in half for small / medium, or quarters for large. Wash thoroughly.');
	m.add('Either cook the bok choi in the broth in the soup broth OR noodle cooking water for 1 minute if noodles required boiling.');
	m.add('Pick garlic and ginger out of soup. Place noodles in bowls. Top with chicken and bok choy. Ladle over soup, garnish with green onions. Great served with chilli paste or fresh chillis.');

n = new notes();
	n.add('Just store bought chicken broth is fine here, but get a good quality one (Campbells in Australia is my favourite brand). Donít use chicken stock powder with hot water for this recipe - the flavour is too chickeny.');
	n.add('Whack the side of your knife onto a garlic clove using the heel of your hand so it bursts open but remains mostly in one piece. This allows the flavour to seep into the soup but can be picked out before serving. You could just mince the garlic using a garlic crusher but youíll have little bits of garlic visible in the broth, rather than being a clear clean broth.');
	n.add(' Chinese cooking wine is a key ingredient to transform store bought chicken broth into a restaurant-quality soup broth. Dry Sherry is an excellent substitute.  Otherwise, Japanese cooking sake or mirin are adequate substitutes (if you use Mirin, skip sugar).');
	n.add(' ');
	n.add(' If you cannot use alcohol, I think the best sub is as follows:');
	n.add(' ');
	n.add('Reduce soy sauce to 1 tbsp');
	n.add('Add 1 tbsp Oyster Sauce. This has umami and will add complexity into the broth flavour to compensate for leaving out cooking wine.');
	n.add(' ');
	n.add('<strong>Extra broth flavouring options:</strong> Star anise, chilli, green onion (just fold them) or onion quarters.');
	n.add('Use toasted sesame oil (brown colour, more intense sesame flavour), not untoasted (yellow, not common in Australia).');
	n.add('Use any noodles you want, fresh or dried but if using less, use less. Hereís a guide of amount of noodles per serving:');
	n.add('Fresh noodles, thin (ie from fridge section, this is what I use) - 90g per serving');
	n.add('Fresh noodles, wide and flat (like thick Thai rice noodles) - 150g per serving (much denser, so you need more)');
	n.add('Dried noodles, pasta (yes, really!) - 60g per serving');
	n.add('Ramen - 1 pack / ‚Äúcake‚Äù per person');
	n.add('Prepare according to packet directions - do not add into the broth (it sucks up lots of the broth). ');
	n.add('<strong>Toppings:</strong> Cook proteins separately to keep things simple. My ‚Äúgo to‚Äù is shredded cooked chicken because I keep little bags in the freezer (poaching keeps it juicy). Egg is also great - just whisk it lightly, pour it in and whisk to create egg ‚Äúribbons‚Äù like in Hot & Sour Soup and Chinese Corn Soup. Chinese BBQ Pork Slices is fabulous (I order it at restaurants on soup), but I never have leftover when I make it.');
	n.add('<strong>Vegetables:</strong> Cut and cook in either noodle cooking water (if noodles require cooking) otherwise if the noodles just require soaking, then cook the vegetables in the broth. Put the vegetables that take the longest to cook in first (like broccoli), and delicate ones last (like beansprouts).');

	n.add('<strong>Veggies & Toppings commonly found on Chinese noodle/ wonton soups:</strong>');
	n.add();
	n.sub('Any Chinese veggies (bok choy/buk choi/pak choi, gai lan/Chinese broccoli, choy sum). ');
	n.sub('Cut Bok Choy into half or quarters lengthwise, for other veg, cut into batons about 5cm long.');
	n.sub('Carrots - sliced on the diagonal.');
	n.sub('Bean sprouts.');
	n.sub('Green beans.');
	n.sub('Other vegetables not common at chinese resteraunts, but still work great:');
	n.sub('zucchini (sliced)');
	n.sub('green beans cabbage (thick slice)');
	n.sub('asparagus, broccoli / broccolini and cauliflower,');
	n.sub('any other vegetable that can be boiled.');

n = new nutrition();
	n.energy = '352cal';
	n.protein.v = '31g';
	n.fat.v = '10g';
	n.sfat.v = '3g';
	n.chol.v = '53mg';
	n.carbs.v = '39g';
	n.sugar.v = '6g';
	n.Fe.v = '4mg';
	n.Na.v = '1.1g';
	n.K.v = '493mg';
	n.Ca.v = '28mg';
	n.vitA.v = '29IU';
	n.vitC.v = '1mg';
n.show();
	


