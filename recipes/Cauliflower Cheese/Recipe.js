const recipeData = {"title":"Cauliflower Cheese","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Cauliflower Cheese`,`Side`,`Most people think of this British classic as a side dish, but as far as I’m concerned, it’s equally worthy as a main!`);
	h.add(`Most recipes will have you just boil the cauliflower, but it’s honestly so much tastier roasted. As for the cheese? I’ve gone with my favourite combination of Red Leicester and Gruyère! Excellent melting qualities for a silky smooth sauce with a gorgeous golden colour and wonderful flavour. But any melting cheese will work a treat here. See the post for details!`);
	
i = new info('Prep Time', '10 min');
	
i = new info('Cook Time', '1 hr');
	
i = new serving('Yield', 5, 'serves');
	
i = new info('Derivative', 'RecipeTin Eats');
	
i = new ingredient('Roasted Cauliflower:');
	i.add(1000, 'g cauliflower florets<note-ref>, note 1</note-ref>');
	i.add(2, ' tbsp extra virgin olive oil');
	i.add(0.5, ' tsp sea salt');
	i.add(0.125, ' tsp pepper');
i = new ingredient('Topping:');
	i.add(50, 'g Red Leicester cheese<note-ref>, grated, note 2</note-ref>');
	i.add(50, 'g Gruyère cheese<note-ref>, grated, note 2</note-ref>');
i = new ingredient('Mornay Sauce:');
	i.add(60, 'g unsalted butter');
	i.add(30, 'g plain flour');
	i.add(250, 'ml milk');
	i.add(250, 'ml cream<note-ref>, or more milk</note-ref>');
	i.add(0.5, ' tsp cooking salt');
	i.add(0.25, ' tsp nutmeg<note-ref>, freshly grated</note-ref>');
	i.add(100, 'g Red Leicester cheese<note-ref>, grated, note 2</note-ref>');
	i.add(50, 'g Gruyère cheese<note-ref>, grated, note 2</note-ref>');


m = new method('Roasted Cauliflower:');
	m.add('Preheat oven to 220&deg;C. Toss cauliflower in oil, salt and pepper. Spread on a large tray.');
	m.add('Roast 20 minutes. <note-ref>Don’t turn. Cauliflower should still be a bit firm, but with some colour on them.</note-ref> Remove from oven.');
	
m = new method('Mornay Sauce:');
	m.add('Turn oven down to 180&deg;C.');
	m.add('Heat milk and cream until hot - either on the stove or in microwave.');
	m.add("Melt butter in a large saucepan or small pot over medium heat. Add flour and cook, stirring regularly, for 3 minutes.");
	m.add("While stirring, pour in half the milk. Once the roux is dissolved into the milk <note-ref>(mixture will thicken)</note-ref>, stir in remaining milk. Stir on the heat for 1 minute. <note-ref>Mixture should be thick enough to coat a wooden spoon.</note-ref>");
	m.add('Turn the stove off, but leave the pot on the turned off stove. Stir in salt, nutmeg and both cheeses. The cheese will thicken the mixture so it’s like a thick sauce.');
	m.add('Add cauliflower and toss to coat in the sauce.');
	
m = new method('Bake:');
	m.add('Transfer mixture to a 2L baking dish. <note-ref>30 x 20 x 5cm.</note-ref>');
	m.add('Sprinkle over Gruyère followed Red Leicester cheese.');
	m.add('Bake for 30 minutes until the cheese is melted, and cauliflower is bubbly and golden.');
	m.add('Sprinkle with parsley, stand for 5 minutes then serve!');
	
n = new notes();
	n.add('You’ll need a large cauliflower, a 1.25kg head should get 1kg of florets.');
	n.add('It’s always best to grate your own cheese rather than buying pre-shredded stuff, which contains anti-caking agents that can make sauces powdery. If using cups instead of weight measures, grate then pack the cheese tightly into the cup to measure.');
	n.sub('Red Leicester is an orange coloured, sharp English cheddar-like cheese. Used for its excellent flavour and colour. Sub with American cheddar<note-ref>(it’s virtually the same)</note-ref> Swiss cheese <note-ref>(which is mass-produced gruyère-like cheese)</note-ref>, Jarslberg, Colby, cheddar, or any other cheese. <note-ref>For Australia, I do not recommend Tasty cheese, it doesn’t melt so well in this type of sauce</note-ref>');
	n.sub('Gruyère is a type of Swiss cheese with a gorgeous nutty flavour and superior melting qualities. Sub with any of the above listed, or other type of Alpine cheese. <note-ref>Emmental, comte ect.</note-ref>');
	n.add('Leftovers will keep in the fridge for 3 to 4 days. Freezer not recommended.');
	n.add('<strong>Make ahead:</strong>');
	n.sub('Cool cauliflower fully then toss in sauce and store in a container.');
	n.sub('When ready to cook, heat mixture slightly so you can toss the cauliflower in the sauce. Transfer to baking dish, top with cheese, bake per recipe.');
	n.add('This recipe as written is unapologetically indulgent, replicating the luxury you’d get at high end steakhouses with the cream and best cheeses for this dish. If you switch the cream for more milk, it decreases to 460 calories per serving. And you’ll cut 40 calories per serving for every 50g of cheese you cut out of the recipe.');
	
n = new nutrition();
	n.energy = '604cal';
	n.protein.v = '20g';
	n.fat.v = '52g';	n.sfat.v = '30g';
	n.chol.v = '148mg';
	n.carbs.v = '19g';
	n.sugar.v = '7g';
	n.fibre.v = '4g';
	n.Fe.v = '2mg';
	n.Na.v = '876mg';
	n.K.v = '758mg';
	n.Ca.v = '495mg';
	n.vitA.v = '1,508IU';
	n.vitC.v = '97mg';
n.show();
	


