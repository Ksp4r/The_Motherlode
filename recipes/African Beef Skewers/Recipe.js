const recipeData = {
	"title":"African Beef Skewers",
	"version":"2.3.1",
	"type":"Side",
	"meal":["Side"],
	"style":[],
	"diet":["Keto","Lactose Free"],
	"hero":["Beef Fillet"],
	"keyword":[]
}

//version 2.3.1
new header(`African Beef Skewers`,`Side`);

i = new info('Derivative','Deborah Murtagh');

i = new ingredient('');
	i.add(100, 'g beef fillet','minced in food processor');
	i.add(1, ' small red onion','finely chopped');
	i.add(1, ' clove garlic','crushed');
	i.add(0.5, ' tsp ground cinnamon');
	i.add(1, ' tsp preserved lemon','finely chopped');
	i.add(0.5, ' tbsp fennel seeds','toasted');
	i.add('Salt and pepper');

m = new method('');
	m.add('Mix all the ingredients together in a bowl, pounding the mixture well with your hand to combine.');
	m.add('Shape small ammounts of the mixture into small sausages.<note-ref>Note 1</note-ref>');
	m.add('Fry gently in a little coconut oil until brown on all sides and cooked through. Skewer and serve warm with dipping sauce.');

n = new notes();
	n.add('Keep the mixture from sticking to your hands while shaping by keeping your hands damp.');