import re

email_re = re.compile(
    r'^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*@(?:[A-Za-z0-9!-]+\.)+[A-Za-z]{2,}$')


def validate(email):
    result = email_re.match(email)

    print(bool(result))


validate("a@b.cd")
validate("hell.-w.rld@example.com")
validate(".b@sh.rc")
validate("example@test.c0")
validate("freecodecamp.org")
validate("develop.ment_user@c0D!NG.R.CKS")
validate("hello.@wo.rld")
validate("hello@world..com")
validate("git@commit@push.io")