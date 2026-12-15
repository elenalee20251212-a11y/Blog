---
title: Honor PDE 课程讲义 - 7.1-7.3 设置、特征线法与变分法
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 17
---

# 7 哈密顿–雅可比方程

## 7.1 设置与特征线法

哈密顿–雅可比方程具有如下形式：$$u_t+H(u_x,x)=0。 \tag{7.1}$$例如，对于 Burgers 方程$$v_t+v\cdot\partial_xv=0，$$积分一次可得$$u_t+\frac12(u_x)^2=0，\qquad v=u_x。$$更一般地，（7.1）的右端可以是函数 $F(t,x)$，这等价于取哈密顿量 $H(u_x,x,t)=H(u_x,x)-F(t,x)$。

接下来使用特征线法求解$$u_t+H(u_x,x,t)=0。 \tag{7.2}$$与 Burgers 方程比较，我们应当对方程关于 $x$ 求导，使（7.2）变成半线性方程。确实，令 $v=u_x$ 并对 $x$ 求导，得到$$v_t+\partial_pH(v,x,t)\cdot v_x+\partial_xH(v,x,t)=0。$$令 $\eta(s)$ 为特征线，并令$$p(s)=v(s,\eta(s))。$$则$$\dot\eta(s)=\partial_pH(p(s),\eta(s),s)，\qquad \dot p(s)=-\partial_xH(p(s),\eta(s),s)。 \tag{7.3}$$（7.3）称为哈密顿方程（原文称 *Hamiltonian’s PDE*）。

**命题 7.1（哈密顿量守恒）**：假设 $H(p,x,s)=H(p,x)$。则 $H(p(s),\eta(s),s)$ 为常数。

**证明**：令 $H(s)=H(p(s),s,\eta(s))$。则$$
\begin{aligned}
\dot H(s)
&=\partial_pH\cdot\dot p(s)+\partial_xH\cdot\dot\eta(s)\\
&=\partial_pH\cdot(-\partial_xH)
+(\partial_xH)\cdot(\partial_pH)=0。
\end{aligned}
$$

$\square$

（原文此处将哈密顿函数的自变量次序写作 $H(p(s),s,\eta(s))$，照录。）

从物理上看，$H(p,x,s)=H(p,x)$ 意味着外力 $F(t,x)=F(x)$ 是保守的，因此哈密顿量（即能量）守恒。

## 7.2 变分法与拉格朗日力学

我们知道，特征线的交叉可能导致问题，因此尝试使用解的另一种表示。

引入拉格朗日函数 $L(q,x,t)$ 以及变分问题$$\inf_{w\in A}I[w] =\inf_{w\in A}\int_0^tL(\dot w(s),w(s),s)\,ds，$$其中允许函数集合为$$A=\{w\in C^2[0,t]:w(0)=y，\ w(t)=x\}。$$拉格朗日力学的思想是：变分问题的极小化子 $t\mapsto w(t)$ 应当给出相空间中系统的轨迹。

假设 $\eta$ 是极小化子。对任意 $v\in C_0^2[0,t]$，函数 $i(\varepsilon)=I[\eta+\varepsilon v]$ 在 $\varepsilon=0$ 处取得极小值，因此 $i'(0)=0$。直接计算得到$$
\begin{aligned}
0=i'(0)
&=\left.\frac d{d\varepsilon}\right|_{\varepsilon=0}
\int_0^tL(\dot\eta+\varepsilon\dot v,\eta+\varepsilon v,s)\,ds\\
&=\int_0^t\left[(\partial_qL)\cdot\dot v
+(\partial_xL)v\right]\,ds\\
&=\int_0^t\left[-\frac d{ds}(\partial_qL)
+\partial_xL\right]v\,ds。
\end{aligned}
$$

由于这对所有 $v\in C_0^2[0,t]$ 都成立，必有$$-\partial_xL+\frac d{ds}(\partial_qL)\equiv0。 \tag{7.4}$$这就是欧拉–拉格朗日方程（Euler–Lagrange equation）。

例如，为了描述在势场中运动的粒子，取$$L(q,x,s)=\frac12mq^2-\Phi(s,x)。$$于是$$\partial_xL=-\partial_x\Phi(s,x)，\qquad \partial_qL=mq。$$方程（7.4）变为$$\Phi'(s,\eta(s)) +\frac d{ds}\bigl(m\dot\eta(s)\bigr)=0 \Longrightarrow m\ddot\eta(s)=-\Phi'(s,\eta(s))，$$（原文此处使用撇号 $\Phi'$，照录。）

即质量乘以加速度等于外力，而外力是势场的负梯度。

为了将其与哈密顿方程（7.3）联系起来，定义$$p(s)=\partial_qL(\dot\eta,\eta,s)。$$假设方程 $p=\partial_qL(q,x,s)$ 可以解出$$q=q(p,x,s)，$$并令$$H(p,x)=p\cdot q(p,x,s)-L(q(p,x),x,s)。$$则欧拉–拉格朗日方程（7.4）变为（7.3）。事实上，根据 $q(\cdot)$ 的定义以及欧拉–拉格朗日方程，$$\dot\eta(s)=q(p(s),\eta(s),s)，\qquad \dot p(s)=\partial_xL。$$另一方面，$$\partial_pH =q(p,x,s)+p\cdot\frac{\partial q}{\partial p} -\partial_qL\cdot\frac{\partial q}{\partial p} =q，$$以及$$
\begin{aligned}
\partial_xH(p(s),\eta(s),s)
&=p\cdot\frac{\partial q}{\partial x}
-\frac{\partial L}{\partial q}\frac{\partial q}{\partial x}
-\partial_xL\\
&=-\partial_xL。
\end{aligned}
$$

## 7.3 勒让德变换

函数 $L$ 与 $H$ 通过所谓的勒让德变换（Legendre transform），即凸对偶联系起来。

令 $L(q):\mathbb{R}^d\to\mathbb{R}$ 是凸函数，并且在无穷远处具有超线性增长，即$$\lim_{|q|\to\infty}\frac{L(q)}{|q|}=+\infty。$$ $L$ 的勒让德变换 $L^*(p)$ 定义为$$L^*(q)=\sup_{q\in\mathbb{R}^d}\{p\cdot q-L(q)\}。$$（原文此处公式左端写作 $L^*(q)$，而上一句记为 $L^*(p)$，照录。）

如果 $L(q)$ 足够良好，使得上确界可以取得，则勒让德变换有更简单的形式。事实上，假设 $q^*$ 是最大值点，则$$\left.\frac{\partial}{\partial q} \left(p\cdot q-L(q)\right)\right|_{q=q^*} =0 \Longrightarrow p=\partial_qL(q^*)。$$因此$$L^*(q)=p\cdot q^*-L(q^*)，$$其中 $q^*$ 满足 $p=\partial_qL(q^*)$。

（原文此处也写作 $L^*(q)$，照录。）

勒让德变换确实体现了一种对偶性。

**命题 7.2**：函数 $p\mapsto H(p)$ 是凸函数并具有超线性增长，而且 $L=H^*=L^{**}$。

先回忆凸函数的一个事实。

**引理 7.3**：设 $\{\varphi_\alpha\}_{\alpha\in A}$ 是一族凸函数，则$$\varphi^*(x)=\sup_{\alpha\in A}\varphi_\alpha(x)$$也是凸函数。

**证明**：回忆，一个函数 $f$ 是凸函数，当且仅当对所有满足 $\varphi(x_0)>y_0$ 的 $x_0,y_0$，存在经过 $y_0$ 的超平面 $y=\ell(x)$，使得 $\varphi(x)\geq\ell(x)$ 对所有 $x$ 成立。

如果 $\varphi^*(x_0)>y_0$，由定义，存在某个 $\varphi_\alpha$，使得 $\varphi_\alpha(x_0)>y_0$。因此存在超平面 $y=\ell(x)$，使得 $\varphi_\alpha\geq\ell$，从而 $\varphi^*\geq\varphi_\alpha\geq\ell$，结论成立。$\square$

**证明**：由于 $q\mapsto p\cdot q-L(q)$ 是一族凸函数（事实上是线性函数），由引理 7.3，$p\mapsto H(p)$ 是凸的。（原文将函数变量写作 $q$；若要得到关于 $p$ 的凸性，应将其视为关于 $p$ 的仿射函数族，原文此处变量记号有误。）

对 $\lambda>0$，有$$H(p)\geq\lambda|p|-L(\lambda) \geq\lambda|p|-\max_{|q|\leq\lambda}L(q)。$$因此$$\liminf_{|p|\to\infty}\frac{H(p)}{|p|} \geq\liminf_{|p|\to\infty} \left(\lambda-\frac{\max_{|q|\leq\lambda}L(q)}{|p|}\right) \geq\lambda。$$这对每个 $\lambda$ 都成立，所以 $H$ 是超线性的。

由定义，$$H(p)+L(q)\geq p\cdot q，\qquad\forall p,q\in\mathbb{R}。$$（原文此处写作 $\mathbb{R}$，未标 $d$，照录。）

因此$$L(q)\geq p\cdot q-H(p)，\qquad\forall p \Longrightarrow L(q)\geq H^*(q)。$$另一方面，由于 $L(q)$ 是凸的，存在经过 $q$ 且位于 $L(\cdot)$ 下方的超平面。将其写成$$\ell(r)=a\cdot(r-q)+L(q)\leq L(r)。$$于是$$
\begin{aligned}
H^*(q)
&=\sup_{p\in\mathbb{R}^d}\{p\cdot q-H(p)\}\\
&=\sup_{p\in\mathbb{R}^d}
\left\{p\cdot q-\sup_{r\in\mathbb{R}^d}
\left(p\cdot r-L(r)\right)\right\}\\
&=\sup_p\inf_r\{p\cdot(q-r)+L(r)\}\\
&\geq\inf_r\{a\cdot(q-r)+L(r)\}\\
&\geq L(q)。
\end{aligned}
$$

证明完成。$\square$
