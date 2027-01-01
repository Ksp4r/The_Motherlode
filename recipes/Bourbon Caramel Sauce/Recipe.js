const recipeData = {
	"title":"Bourbon Caramel Sauce",
	"version":"1.0.0",
	"type":"Condiment",
	"meal":["Condiment"],
	"style":[],
	"diet":[],
	"hero":[],
	"keyword":[]
}

//Version 1.0.0

h = new header(`Bourbon Caramel Sauce`,`Condiment`);
	
i = new info('Prep Time', '5 min');
	
i = new info('Cook Time','2 min');
	
i = new serving('Yield', 1, 'Cups');
	
i = new info('Derivative','Shugary Sweets');
	
i = new ingredient('');
	i.add(0.25, ' cup unsalted butter');
	i.add(0.5, ' cup light brown sugar','packed');
	i.add(3, ' tbsp thickened cream');
	i.add(2, ' tbsp Bourbon');
	i.add(1, ' pinch salt');
	
m = new method('');
	m.add('In a small saucepan over medium heat, melt butter. ');
	m.add('Add in brown sugar, cream, salt, and bourbon. Whisk over medium-high heat until boiling. Boil 1 full minute.');
