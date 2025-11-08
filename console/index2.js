function fn3() {
  noexisto.propiedad;
}

function fn2() {
  return fn3();
}

function fn1() {
  return fn2();
}

fn1();
