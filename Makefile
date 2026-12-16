.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara272 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara272 demo

grafico:
	./bin/ara272 grafico assets/grafico.svg

serve:
	./bin/ara272 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara272 grafico /tmp/ara272-grafico-check.svg
	diff assets/grafico.svg /tmp/ara272-grafico-check.svg
	./bin/ara272 demo > /dev/null
	./bin/ara272 parear exemplo/aprendizes.json > /dev/null

clean:
	rm -rf node_modules dist
