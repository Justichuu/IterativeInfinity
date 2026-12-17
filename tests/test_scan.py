"""scan.py's own logic, with no network: verdicts, issuer powers, and reading names. Standard library only."""
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import scan  # noqa: E402


def test_verdicts():
    assert scan.verdict({'frozen': True, 'usd': 9.0}, 0.02) == 'stuck'
    assert scan.verdict({'frozen': False, 'usd': None}, 0.02) == 'u'
    assert scan.verdict({'frozen': False, 'usd': 0.03}, 0.02) == 'sell'
    assert scan.verdict({'frozen': False, 'usd': 0.02}, 0.02) == 'dust'   # not above what it locks


def test_shapes_are_one_or_zero():
    params = {'clawback': 'ADDR', 'freeze': '', 'default-frozen': True}
    assert scan.shapes(params, {'verification_tier': 'suspicious'}) == {
        'clawback': 1, 'freeze': 0, 'default-frozen': 1, 'pera-suspicious': 1}
    assert set(scan.shapes({}, {}).values()) == {0}


def test_addresses_keep_order_and_drop_repeats(monkeypatch):
    monkeypatch.setattr(scan, 'get', lambda url: {'caAlgo': ['B', 'A']})
    assert scan.addresses(['A', 'me.algo', 'C']) == ['A', 'B', 'C']


def test_a_name_with_no_verified_address_is_said_plainly(monkeypatch):
    monkeypatch.setattr(scan, 'get', lambda url: {})
    with pytest.raises(SystemExit, match='no verified Algorand address'):
        scan.addresses(['nobody.algo'])
