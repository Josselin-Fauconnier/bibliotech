import { describe, it, expect, vi, beforeEach } from 'vitest';
import bcrypt from 'bcrypt';
import * as userModel from '../models/user-model.js';
import { changePassword } from './user-controller.js';

vi.mock('bcrypt');
vi.mock('../models/user-model.js');

function buildRes() {
  const json = vi.fn();
  const status = vi.fn().mockReturnValue({ json });
  return { res: { status, json }, status, json };
}

function buildReq(newPassword = 'Nouveau123!+aq') {
  return {
    user: { userId: 1 },
    body: { currentPassword: 'Ancien123!+aq', newPassword },
  };
}

describe('changePassword', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(userModel.findUserById).mockResolvedValue({ id: 1, password: 'ancien-hash' });
  });

  it('retourne 403  si le mot de passe actuel est faux', async () => {
    const { res, status } = buildRes();
    vi.mocked(bcrypt.compare).mockResolvedValue(false);

    await changePassword(buildReq(), res);

    expect(status).toHaveBeenCalledWith(403);
    expect(userModel.updatePassword).not.toHaveBeenCalled();
  });

  it('retourne 400 si le nouveau mot de passe est trop faible', async () => {
    const { res, status } = buildRes();

    await changePassword(buildReq('a'), res);

    expect(status).toHaveBeenCalledWith(400);
    expect(userModel.updatePassword).not.toHaveBeenCalled();
  });

  it('enregistre le nouveau mot de passe haché si tout est valide', async () => {
    const { res, status } = buildRes();
    vi.mocked(bcrypt.compare).mockResolvedValue(true);
    vi.mocked(bcrypt.hash).mockResolvedValue('nouveau-hash');

    await changePassword(buildReq(), res);

    expect(userModel.updatePassword).toHaveBeenCalledWith(1, 'nouveau-hash');
    expect(status).not.toHaveBeenCalled();
  });
});
