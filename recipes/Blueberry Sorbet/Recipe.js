const recipeData = {"title":"Blueberry Sorbet","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Keto"],"hero":[],"keyword":[]}

//Version 1.0.0





base = 4;

new header(`Blueberry Sorbet`,`Dessert`,`Oooh . There’s nothing quite like the smell of fresh blueberries. Something quite magical happens when you eat them your body feels so light and renewed, it sort of rewards you for being so kind to it. This is so good I’d even eat it for breakfast! `);
  
i = new serving('Yield', 4, 'serves');

i = new info('Derivative', 'Deborah Murtagh');

i = new ingredient('');
	i.add(2, ' cups blueberries');
	i.add(1, ' cup ice');
	i.add(2, ' tbsp erythritol icing sugar');
	i.add(1, 'lemon','juiced');
	i.add('Cinnamon','to taste');


m = new method('');
	m.add('Place all the ingredients into your high powered blender and blitz to make a smooth sorbet consistency.<note-ref> You may need to stir a few times during blending to ensure it whizzes smoothly.</note-ref>');

n = new notes();
	n.add('If it’s too soft you can place in the freezer for a few minutes to firm. But if left too long it will turn into an ice block so watch carefully!');


