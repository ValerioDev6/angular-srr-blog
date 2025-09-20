import { simulateDelayUtil } from 'api/utils/simulate-delay,util';
import { Request, Response } from 'express';
import { MOCK_SERVICES } from './mocks';

export const getBlog = async (req: Request, res: Response) => {
  const { id } = req.params;
  await simulateDelayUtil();

  const blog = MOCK_SERVICES.find((b) => b.id === Number(id));

  if (blog) {
    res.status(200).json(blog);
    return;
  }
};

export const getBlogsIds = async (req: Request, res: Response) => {
  await simulateDelayUtil();
  const blogIds = MOCK_SERVICES.map((b) => ({ id: b.id.toString() }));
  res.status(200).json(blogIds);
};
