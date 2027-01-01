const recipeData = {"title":"Lemon Chicken Salad","version":"2.3.1","type":"Side","meal":["Side","Salad"],"style":[],"diet":["Keto"],"hero":[],"keyword":[]}

//Version 2.3.1






h = new header(`Lemon Chicken Salad`,`Side`);
	h.add('This is my favourite fast meal during Active Phase, you can do this with any meat of course. It’s clean and fresh, quick and very easy');

i = new info('Derivative','Deborah Murtagh');

i = new ingredient('');
	i.add(70, 'g mixed baby salad leaves','or mesclun salad');
	i.add('thin slices red onion');
	i.add(2, ' cherry tomatoes','quartered');
	i.add('chives','chopped');
	i.add(1, ' handful of parsley','finely chopped');
	i.add(1, ' tsp apple cider vinegar');
	i.add(1, ' small lemon');
	i.add(100, 'g chicken');
	i.add('Smoked garlic salt','optional');

m = new method('');
	m.add('Cook your meat with no fat as usually then chop into small pieces and cover with the lemon juice.');
	m.add('Sprinkle with the garlic salt and Himalayan salt.');
	m.add('Arrange your lettuce leaves in your bowl and sprinkle of the Apple Cider Vinegar and mix through with your fingertips.');
	m.add('Layer your chicken on top, then arrange your tomato quarters and red onion.');
	m.add('Top with the chopped parsley and finally the chives.');

n = new notes();
	n.add('If you have any edible flowers in the garden like calendulas, pansies, violas etc, place a few petals on top to make it sexy!');


