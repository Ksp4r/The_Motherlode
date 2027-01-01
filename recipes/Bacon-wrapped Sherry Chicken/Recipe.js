const recipeData = {"title":"Bacon-wrapped Sherry Chicken","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Nut Free"],"hero":["Chicken Thigh"],"keyword":[]}

//Version 2.3.1






h = new header(`Bacon-wrapped Sherry Chicken`,`Main`);
	h.add('Lovely and tasty and also tender. This is an original recipe.');
	
i = new info('Prep Time', '10 min');

i = new info('Cook Time', '1 hr');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Best Recipes');
	
i = new ingredient('');
	i.add(8, ' chicken thigh fillets','deboned, note 1');
	i.add(0.25, ' cup chicken stock');
	i.add(0.25, ' cup white sherry','ntoe 2');
	i.add(0.25, ' cup dried apricots','chopped');
	i.add(0.5, ' cup cream cheese');
	i.add(1, ' small onion','thinly sliced');
	i.add(0.25, ' cup button mushrooms','sliced');
	i.add(2, ' eggs','beaten');
	i.add(2, ' tbsp parsley','chopped');
	i.add(8, ' rashers bacon','lean');
	
m = new method('');
	m.add('Preheat oven to 170&deg;C. In a large bowl, combine apricot, onion, mushroom and parsley, cream cheese and eggs.');
	m.add('Place a small amount of mixture into the thighs and wrap with one slice of bacon. Use a toothpick to secure bacon and stuffing.');
	m.add('Place in a rectangular casserole dish and marinate in stock and sherry for at least an hour.');
	m.add('Cover casserole with a lid, and bake for 45 minutes - 1 hour or until cooked through.Serve with vegetables, potatoes or rice.');
	
n = new notes();
	n.add('Boneless chicken breast can also be used.');
	n.add('Be sure to use white, not dry, sherry.');
	n.add('This is cooked in the stock and sherry so that it stays moist.');
	n.add('User Comments:');
		n.sub('This recipe has delicious taste but I found it difficult to stuff the thighs as the apricot / egg mixture was very runny. During cooking the egg mixture sets so it doesn’t run out all over the dish.');
			n.sublist.setAttribute('style','font-style:italic;');
	


